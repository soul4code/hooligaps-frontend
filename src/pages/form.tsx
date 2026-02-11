import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Button, Card, Label, Spinner, TextInput } from "flowbite-react";
import { submitHistoryItem } from "../api/history.ts";
import { Link } from "react-router";

const validationSchema = Yup.object({
  date: Yup.string().required("Дата обязательна"),
  first_name: Yup.string().required("Имя обязательно"),
  last_name: Yup.string().required("Фамилия обязательна"),
});

const ErrorMessageWithBackend: React.FC<{
  fieldName: string;
  backendErrors: Record<string, string>;
}> = ({ fieldName, backendErrors }) => {
  return backendErrors[fieldName] ? (
    <span className="text-red-500">{backendErrors[fieldName]}</span>
  ) : (
    <ErrorMessage name={fieldName} className="text-red-500" component="span" />
  );
};

const FormPage: React.FC = () => {
  const [backendErrors, setBackendErrors] = useState<Record<string, string>>(
    {},
  );
  const [showSuccess, setShowSuccess] = useState(false);
  return (
    <Card>
      <Formik
        validationSchema={validationSchema}
        initialValues={{ first_name: "", last_name: "", date: "" }}
        onSubmit={async (values) => {
          setShowSuccess(false);
          await submitHistoryItem(values)
            .then(() => {
              setBackendErrors({});
              setShowSuccess(true);
            })
            .catch((error) => {
              setBackendErrors(error.response?.data?.error);
            });
        }}
      >
        {({ isSubmitting, errors }) => {
          return (
            <Form>
              <div className="grid md:grid-cols-3 gap-3">
                <Label>
                  Дата
                  <Field
                    disabled={isSubmitting}
                    as={TextInput}
                    type="date"
                    id="date"
                    name="date"
                    placeholder="Дата"
                    error={errors.date}
                  />
                  <ErrorMessageWithBackend
                    backendErrors={backendErrors}
                    fieldName="date"
                  />
                </Label>

                <Label>
                  Имя
                  <Field
                    disabled={isSubmitting}
                    as={TextInput}
                    id="first_name"
                    name="first_name"
                    placeholder="Имя"
                    error={errors.first_name}
                  />
                  <ErrorMessageWithBackend
                    backendErrors={backendErrors}
                    fieldName="first_name"
                  />
                </Label>

                <Label>
                  Фамилия
                  <Field
                    disabled={isSubmitting}
                    as={TextInput}
                    id="last_name"
                    name="last_name"
                    placeholder="Фамилия"
                    error={errors.last_name}
                  />
                  <ErrorMessageWithBackend
                    backendErrors={backendErrors}
                    fieldName="last_name"
                  />
                </Label>
              </div>
              <div className="flex mt-4 items-end justify-end">
                <Button disabled={isSubmitting} type="submit">
                  {isSubmitting ? <Spinner /> : "Отправить"}
                </Button>
              </div>
            </Form>
          );
        }}
      </Formik>
      {showSuccess ? (
        <Card className="bg-green-300">
          <p>
            Успех! Перейти на{" "}
            <Link className="text-blue-500" to="/table">
              страницу истории
            </Link>
          </p>
        </Card>
      ) : null}
    </Card>
  );
};

export default FormPage;
