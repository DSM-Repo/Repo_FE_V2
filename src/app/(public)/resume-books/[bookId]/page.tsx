'use client'

import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'

import { getSavedAccessToken } from '@/features/auth/api'
import { splitIntroduction } from '@/shared/lib/resumeIntroduction'
import { useResumePageSize } from '@/shared/lib/useResumePageSize'
import {
  getLibraryResumeByStudentId,
  clearLegacyLibraryCache,
  type LibraryResume,
  type LibraryResumePage,
} from '@/features/library/api'
import { getLibraryNavigationItems } from '@/features/library/navigation'
import type { ResumeBookSheetContent } from '@/shared/ui'
import { AppHeader, Button, ResumeFeedbackSheet, SearchField } from '@/shared/ui'

import styles from './page.module.css'

type ResumeLoadState =
  | {
      readonly kind: 'failure'
      readonly message: string
    }
  | {
      readonly kind: 'loading'
    }
  | {
      readonly kind: 'success'
      readonly resume: LibraryResume
    }

function subscribeToSavedAccessToken(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange)

  return () => window.removeEventListener('storage', onStoreChange)
}

function getSavedAccessTokenSnapshot(): string | undefined {
  return getSavedAccessToken()
}

function getServerAccessTokenSnapshot(): string | undefined {
  return undefined
}

function parseStudentId(value: string): number | undefined {
  const studentId = Number(value)

  if (!Number.isSafeInteger(studentId) || studentId <= 0) {
    return undefined
  }

  return studentId
}

function toHeadline(resume: LibraryResume) {
  return `${resume.date}학년도 ${resume.cohort}기 ${resume.year}학년`
}

function toSheetContent(resume: LibraryResume, page: LibraryResumePage): ResumeBookSheetContent {
  const introduction = splitIntroduction(resume.introduce)

  return {
    activities: [],
    contests: [],
    email: resume.email,
    headline: toHeadline(resume),
    introTitle: introduction.introTitle,
    introduce: introduction.introduce,
    majorName: resume.majorName,
    name: resume.name,
    pageContent: page.content,
    pageType: page.type,
    portfolioUrl: resume.portfolioUrl,
    profileImageUrl: resume.profileImageUrl,
    project: page.project,
    projects: [],
    skills: page.type === 'PROFILE' ? resume.skills : [],
  }
}

function sortResumePages(pages: readonly LibraryResumePage[]) {
  return [...pages].sort((leftPage, rightPage) => leftPage.index - rightPage.index)
}

export default function ResumeBookPage() {
  const params = useParams<{ readonly bookId: string }>()
  const accessToken = useSyncExternalStore(
    subscribeToSavedAccessToken,
    getSavedAccessTokenSnapshot,
    getServerAccessTokenSnapshot,
  )
  const studentId = parseStudentId(params.bookId)
  const [loadState, setLoadState] = useState<ResumeLoadState>({ kind: 'loading' })
  const [pageIndex, setPageIndex] = useState(0)
  const pageSize = useResumePageSize(980)
  const pageState: ResumeLoadState = useMemo(
    () =>
      studentId === undefined
        ? {
            kind: 'failure',
            message: '학생 ID 형식이 올바르지 않습니다.',
          }
        : loadState,
    [loadState, studentId],
  )
  const sortedPages = useMemo(
    () => (pageState.kind === 'success' ? sortResumePages(pageState.resume.pages) : []),
    [pageState],
  )
  const lastPageIndex = Math.max(0, Math.floor((sortedPages.length - 1) / pageSize) * pageSize)
  const startIndex = Math.min(pageIndex - pageIndex % pageSize, lastPageIndex)
  const visiblePages = sortedPages.slice(startIndex, startIndex + pageSize)

  useEffect(() => {
    if (studentId === undefined) {
      return
    }

    let ignoresResult = false
    const validStudentId = studentId

    async function loadResume() {
      clearLegacyLibraryCache()
      if (!accessToken) {
        setLoadState({
          kind: 'failure',
          message: '공개된 포트폴리오 문서가 없습니다.',
        })
        return
      }

      setLoadState({ kind: 'loading' })
      const result = await getLibraryResumeByStudentId({ accessToken, studentId: validStudentId })

      if (ignoresResult) {
        return
      }

      if (result.kind === 'success') {
        setLoadState({
          kind: 'success',
          resume: result.resume,
        })
        return
      }

      setLoadState({
        kind: 'failure',
        message: result.message,
      })
    }

    void loadResume()

    return () => {
      ignoresResult = true
    }
  }, [accessToken, studentId])

  return (
    <main className={styles.page}>
      <AppHeader activeItem="library" items={getLibraryNavigationItems(accessToken)} showLogout={Boolean(accessToken)} />
      <section className={styles.workspace} aria-label="레주메북 포트폴리오 열람">
        <div className={styles.contentLayer}>
          {pageState.kind === 'loading' ? (
            <section className={styles.emptyState} aria-live="polite">
              <p className={styles.emptyMessage}>공개 이력서를 불러오는 중입니다.</p>
            </section>
          ) : null}
          {pageState.kind === 'failure' ? (
            <section className={styles.emptyState} aria-live="polite">
              <p className={styles.emptyMessage}>{pageState.message}</p>
              <Link className={styles.returnButton} href="/library">
                도서관 돌아가기
              </Link>
            </section>
          ) : null}
          {pageState.kind === 'success' ? (
            <section className={styles.viewer} aria-labelledby="resume-book-title">
              <h1 className={styles.visuallyHidden} id="resume-book-title">
                {pageState.resume.name} 이력서
              </h1>
              {sortedPages.length > 0 ? (
                <>
                  <div className={styles.toolbar}>
                    <Link className={styles.filterButton} href={`/library?date=${pageState.resume.date}`} aria-label="목록으로 돌아가기">
                      ←
                    </Link>
                    <SearchField className={styles.searchField} placeholder="이름으로 학생을 찾아보세요." readOnly />
                    <Button className={styles.downloadButton} variant="bordered-dark">
                      전체 PDF 다운로드
                    </Button>
                  </div>
                  <div data-resume-viewport className={styles.sheetViewport}>
                    <button
                      aria-label="이전 페이지"
                      className={styles.pageArrow}
                      disabled={startIndex === 0}
                      type="button"
                      onClick={() => setPageIndex(Math.max(0, startIndex - pageSize))}
                    >
                      ‹
                    </button>
                    <div className={styles.sheets}>
                      {visiblePages.map((page) => (
                        <ResumeFeedbackSheet
                          pagesPerSpread={pageSize}
                          ariaLabel={`${pageState.resume.name} 이력서 ${page.index + 1}쪽`}
                          content={toSheetContent(pageState.resume, page)}
                          key={page.id}
                        />
                      ))}
                    </div>
                    <button
                      aria-label="다음 페이지"
                      className={styles.pageArrow}
                      disabled={startIndex === lastPageIndex}
                      type="button"
                      onClick={() => setPageIndex(Math.min(lastPageIndex, startIndex + pageSize))}
                    >
                      ›
                    </button>
                  </div>
                  <p className={styles.pageIndicator} aria-label="이력서 페이지" aria-live="polite">
                    <strong>{Math.min(startIndex + pageSize, sortedPages.length)}</strong> / {sortedPages.length}
                  </p>
                </>
              ) : (
                <section className={styles.emptyState} aria-live="polite">
                  <p className={styles.emptyMessage}>공개된 포트폴리오 문서가 없습니다.</p>
                </section>
              )}
            </section>
          ) : null}
        </div>
      </section>
    </main>
  )
}
