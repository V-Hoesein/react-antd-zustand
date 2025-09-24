interface IPagination {
  page: number
  limit: number
  total: number
  totalPages: number
  hasNext: boolean
  hasPrev: boolean
}

interface ILinks {
  self: string
  first?: string
  last?: string
  next?: string
  prev?: string
}

interface IError<T> {
  code: string
  message: string
  field?: string
  details?: T
}

interface IMeta {
  message: string
  timestamp: string
  requestId?: string
  pagination?: IPagination
}

interface ISuccessResponse<T> {
  success: true
  data: T
  meta: IMeta
  links?: ILinks
}

interface IErrorResponse<T> {
  success: false
  error: IError<T> | IError<T>[]
  meta: Omit<IMeta, 'pagination'>
}

type IAPIResponse<T> = ISuccessResponse<T> | IErrorResponse<T>

type IListResponse<T> = ISuccessResponse<T[]> & {
  meta: IMeta & { pagination: IPagination }
}

type ISingleResponse<T> = ISuccessResponse<T>

export type {
  IPagination,
  ILinks,
  IError,
  IMeta,
  IAPIResponse,
  ISuccessResponse,
  IErrorResponse,
  IListResponse,
  ISingleResponse,
}
