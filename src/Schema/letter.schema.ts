import { z } from "zod";

export const letterSchema = z
  .object({
    // المسلسل (جاي من DB - readonly)
    serial: z.number().optional(),

    // الصيغة (pdf / jpeg)
    format: z.enum(["pdf", "jpeg"], {
      message: "اختار الصيغة",
    }),

    // اسم المشروع (dropdown - مطلوب)
    projectName: z
      .string()
      .min(1, "اسم المشروع مطلوب"),

    // التاريخ (مطلوب)
    date: z
      .string()
      .min(1, "التاريخ مطلوب")
      .refine((val) => !isNaN(Date.parse(val)), {
        message: "تاريخ غير صحيح",
      }),

    // النوع (صادر / وارد)
    type: z.enum(["صادر", "وارد"], {
      message: "اختار النوع",
    }),

    // رقم المكاتبة
    letterNumber: z
      .string()
      .min(1, "رقم المكاتبة مطلوب")
      .max(50, "رقم المكاتبة طويل"),

    // الموضوع (بخصوص)
    subject: z
      .string()
      .min(1, "الموضوع مطلوب")
      .max(1000, "الموضوع طويل"),

    // من
    from: z
      .string()
      .min(1, "حقل (من) مطلوب"),

    // إلى
    to: z
      .string()
      .min(1, "حقل (إلى) مطلوب"),

    // التأشيرة
    action: z.enum(["حفظ", "متابعة", "إلتزام", "عدم اختصاص"], {
      message: "اختار التأشيرة",
    }),

    // تاريخ الالتزام (اختياري مبدئياً)
    commitmentDate: z
      .string()
      .optional()
      .or(z.literal("")),

    // تاريخ الرد
    replyDate: z
      .string()
      .optional()
      .or(z.literal("")),

    // كود الرد
    replyCode: z
      .string()
      .optional()
      .or(z.literal("")),

    // ملاحظات
    notes: z
      .string()
      .max(1000, "الملاحظات طويلة")
      .optional()
      .or(z.literal("")),
  })
  .refine(
    (data) => {
      // لو التأشيرة = إلتزام لازم تاريخ الالتزام يكون موجود
      if (data.action === "إلتزام") {
        return data.commitmentDate && data.commitmentDate !== "";
      }
      return true;
    },
    {
      message: "تاريخ الالتزام مطلوب عند اختيار (إلتزام)",
      path: ["commitmentDate"],
    }
  )
  .refine(
    (data) => {
      // لو فيه تاريخ رد لازم يكون valid
      if (data.replyDate && data.replyDate !== "") {
        return !isNaN(Date.parse(data.replyDate));
      }
      return true;
    },
    {
      message: "تاريخ الرد غير صحيح",
      path: ["replyDate"],
    }
  )
  .refine(
    (data) => {
      // لو فيه تاريخ التزام لازم يكون valid
      if (data.commitmentDate && data.commitmentDate !== "") {
        return !isNaN(Date.parse(data.commitmentDate));
      }
      return true;
    },
    {
      message: "تاريخ الالتزام غير صحيح",
      path: ["commitmentDate"],
    }
  );

export type LetterFormValues = z.infer<typeof letterSchema>;