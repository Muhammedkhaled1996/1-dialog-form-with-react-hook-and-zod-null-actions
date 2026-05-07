"use client";

import React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Textarea } from "@/components/ui/textarea";

import { LetterFormValues, letterSchema } from "@/Schema/letter.schema";

type Props = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

export default function LetterForms({ open, setOpen }: Props) {
  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { isSubmitting },
  } = useForm<LetterFormValues>({
    resolver: zodResolver(letterSchema),
    defaultValues: {
      format: "pdf",
      projectName: "",
      date: "",
      type: "صادر",
      letterNumber: "",
      subject: "",
      from: "",
      to: "",
      action: "حفظ",
      commitmentDate: "",
      replyDate: "",
      replyCode: "",
      notes: "",
    },
  });

  const actionValue = watch("action");

  const onSubmit = async (data: LetterFormValues) => {
    console.log("FORM DATA:", data);
    setOpen(false);
    reset();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-3xl flex flex-col">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col h-full"
        >
          <DialogHeader>
            <DialogTitle>إنشاء مكاتبة</DialogTitle>
            <DialogDescription>
              أدخل بيانات المكاتبة ثم اضغط حفظ.
            </DialogDescription>
          </DialogHeader>

          <div className="-mx-4 no-scrollbar max-h-[75vh] overflow-y-auto px-4 mt-6">
            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-4 gap-4">
                {/* المشروع */}
                <Controller
                  name="projectName"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field
                      className="col-span-3"
                      data-invalid={fieldState.invalid}
                    >
                      <FieldLabel>اسم المشروع</FieldLabel>
                      <Input {...field} />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* الصيغة */}
                <Controller
                  name="format"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field
                      className="col-span-1"
                      data-invalid={fieldState.invalid}
                    >
                      <FieldLabel>الصيغة</FieldLabel>
                      <select
                        {...field}
                        className="w-full border rounded-md p-2"
                      >
                        <option value="pdf">PDF</option>
                        <option value="jpeg">JPEG</option>
                      </select>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {/* التاريخ */}
                <Controller
                  name="date"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>التاريخ</FieldLabel>
                      <Input type="date" {...field} />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* النوع */}
                <Controller
                  name="type"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>النوع</FieldLabel>
                      <select
                        {...field}
                        className="w-full border rounded-md p-2"
                      >
                        <option value="صادر">صادر</option>
                        <option value="وارد">وارد</option>
                      </select>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </div>

              {/* رقم المكاتبة */}
              <Controller
                name="letterNumber"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>رقم المكاتبة</FieldLabel>
                    <Input {...field} />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              {/* الموضوع */}
              <Controller
                name="subject"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>بخصوص</FieldLabel>
                    <Textarea {...field} />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                {/* من */}
                <Controller
                  name="from"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>من</FieldLabel>
                      <Input {...field} />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* إلى */}
                <Controller
                  name="to"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>إلى</FieldLabel>
                      <Input {...field} />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* التأشيرة */}
                <Controller
                  name="action"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>التأشيرة</FieldLabel>
                      <select
                        {...field}
                        className="w-full border rounded-md p-2"
                      >
                        <option value="حفظ">حفظ</option>
                        <option value="متابعة">متابعة</option>
                        <option value="إلتزام">إلتزام</option>
                        <option value="عدم اختصاص">عدم اختصاص</option>
                      </select>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* تاريخ الالتزام */}
                <Controller
                  name="commitmentDate"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>تاريخ الالتزام</FieldLabel>
                      <Input
                        type="date"
                        {...field}
                        disabled={actionValue !== "إلتزام"}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* تاريخ الرد */}
                <Controller
                  name="replyDate"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>تاريخ الرد</FieldLabel>
                      <Input type="date" {...field} />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* كود الرد */}
                <Controller
                  name="replyCode"
                  control={control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel>كود الرد</FieldLabel>
                      <Input {...field} />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </div>

              {/* ملاحظات */}
              <Controller
                name="notes"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>ملاحظات</FieldLabel>
                    <Textarea {...field} />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>
          </div>

          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button variant="outline" type="button">
                إلغاء
              </Button>
            </DialogClose>

            <Button type="submit" disabled={isSubmitting}>
              حفظ
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
