export interface letterResponse {
  meta: Meta
  data: letterDetails[]
}

export interface Meta {
  page: number
  limit: number
  totalPages: any
  hasNextPage: boolean
  hasPrevPage: boolean
}

export interface letterDetails {
  المسلسل: number
  المسلسل1: string
  "اسم المشروع": string
  التاريخ: string
  "صادر/وارد": string
  "رقم المكاتبة": string
  بخصوص: string
  من: string
  إلي: string
  المطلوب: string
  "تاريخ الإلتزام": any
  "تم الحضور": boolean
  "كود الرد": number
  "تاريخ الرد"?: string
  ملاحظات: any
  جديد: boolean
  صيغة: string
  "تم العرض": boolean
  useradd: any
  userGaha: any
  addtime: any
  userchange?: string
  timechange?: string
  رئيس_اركان: boolean
  قائد_اللواء: boolean
  التبعية: string
  SSMA_TimeStamp: SsmaTimeStamp
}

export interface SsmaTimeStamp {
  type: string
  data: number[]
}
