import type { ProjectImageSize } from '../../../shared/lib/projectImageSize'

export type LibraryAuthInput = {
  readonly accessToken: string
}

export type LibraryBookGroup = {
  readonly cohort: number
  readonly date: number
  readonly year: number
}

export type LibraryBookListInput = LibraryAuthInput

export type LibraryBookListResult =
  | {
      readonly books: readonly LibraryBookGroup[]
      readonly kind: 'success'
    }
  | {
      readonly kind: 'configuration-error' | 'network-error' | 'server-error'
      readonly message: string
    }

export type LibrarySearchInput = LibraryAuthInput & {
  readonly date?: number
  readonly keyword?: string
  readonly major?: string
  readonly page?: number
  readonly size?: number
}

export type LibrarySearchStudent = {
  readonly classNumber?: number
  readonly grade?: number
  readonly major: string
  readonly studentId: number
  readonly studentName: string
  readonly studentNumber?: string
}

export type LibrarySearchResult =
  | {
      readonly kind: 'success'
      readonly students: readonly LibrarySearchStudent[]
      readonly totalElements: number
    }
  | {
      readonly kind: 'configuration-error' | 'network-error' | 'server-error'
      readonly message: string
    }

export type LibraryResumeInput = LibraryAuthInput & {
  readonly studentId: number
}

export type LibraryResumePage = {
  readonly content: string
  readonly id: string
  readonly index: number
  readonly project?: LibraryResumeProject
  readonly type: LibraryResumePageType
}

export type LibraryResumePageType = 'FREE' | 'PROFILE' | 'PROJECT'

export type LibraryResumeProject = {
  readonly imageSize?: ProjectImageSize
  readonly endDate: string
  readonly imageUrl: string
  readonly name: string
  readonly startDate: string
  readonly summary: string
}

export type LibraryResume = {
  readonly cohort: number
  readonly date: number
  readonly email: string
  readonly introduce: string
  readonly majorName: string
  readonly name: string
  readonly pages: readonly LibraryResumePage[]
  readonly portfolioUrl: string
  readonly profileImageUrl: string
  readonly releasedAt: string
  readonly resumeId: string
  readonly skills: readonly string[]
  readonly studentId: number
  readonly studentNumber: string
  readonly year: number
}

export type LibraryResumeResult =
  | {
      readonly kind: 'success'
      readonly resume: LibraryResume
    }
  | {
      readonly kind: 'configuration-error' | 'network-error' | 'not-found' | 'server-error'
      readonly message: string
    }
