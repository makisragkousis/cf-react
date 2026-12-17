import {useState} from "react";
import { z } from "zod";

const formSchema = z.object({
    name: z.string().trim().min(1, {error: "Name is required"}),
    email: z
        .email({error: "Invalid email address"})
        .min(1, {error: "Email is required"}),
    message: z
        .string()
        .trim()
        .min(5, {error: "Message must be greater than 5 characters"})
        .max(8, {error: "Message must be less than 8 characters"})
        .min(1, {error: "Message is required"})
})

type FormValues = z.infer<typeof formSchema>
// type FormValues = {
//   name: string,
//   email: string,
//   message: string
// }

type FormErrors = {
    name?: string,
    email?: string,
    message?: string
}

const initialValues  = {
    name: "",
    email: "",
    message: "",
}


const emailRegex =
    /^([\w-]+(?:\.[\w-]+)*)@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$/;

const MultifieldFormWithZod = () => {
    const [values, setValues] = useState<FormValues>(initialValues);
    const [errors, setErrors] = useState<FormErrors>({});
    const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

    const validateForm = (): boolean => {

        const result = formSchema.safeParse(values);
        // { success: true, data: validatedData }
        // { success: false, error: ZodError }

        if (!result.success) {
            const newErrors: FormErrors = {}
            console.log(result);
            console.log(result.error);
            console.log(result.error.issues);
            result.error.issues.forEach((issue) => {
                const fieldName = issue.path[0] as keyof FormValues; // ['email']
                newErrors[fieldName] = issue.message;
            })
            setErrors(newErrors);
            return false;
        }
        setErrors({})
        return true;
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setValues((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();
        const isValid = validateForm();
        if (isValid) {
            setValues(values)
            setSubmittedData(values);
        }
    }

    const handleClear = () => {
        setValues(initialValues);
        setSubmittedData(null);
        setErrors({});
    }

    return (
        <>
            <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4 mt-8">
                <div>
                    <input
                        type="text"
                        name="name"
                        value={values.name}
                        onChange={handleChange}
                        className="w-full border rounded px-4 py-2"
                        placeholder="Name"
                        // required
                    />
                    {errors.name && (
                        <p className="text-cf-dark-red text-sm mt-1">{errors.name}</p>
                    )}
                </div>
                <div>
                    <input
                        type="text"
                        name="email"
                        value={values.email}
                        onChange={handleChange}
                        className="w-full border rounded px-4 py-2"
                        placeholder="Email"
                        // required
                    />
                    {errors.email && (
                        <p className="text-cf-dark-red text-sm mt-1">{errors.email}</p>
                    )}
                </div>
                <div>
          <textarea
              name="message"
              value={values.message}
              onChange={handleChange}
              className="w-full border rounded px-4 py-2"
              placeholder="Message"
              // minLength={5}
              // required
          >
          </textarea>
                    {errors.message && (
                        <p className="text-cf-dark-red text-sm mt-1">{errors.message}</p>
                    )}
                </div>
                <div className="flex gap-4">
                    <button
                        type="submit"
                        className="bg-cf-dark-red text-white px-4 py-2 rounded">
                        Submit
                    </button>
                    <button
                        type="button"
                        onClick={handleClear}
                        className="bg-cf-gray text-white px-4 py-2 rounded">
                        Clear
                    </button>
                </div>
            </form>
            {submittedData && (
                <div className="mt-6 max-w-md mx-auto border-t pt-4 space-y-2">
                    <p><strong>Name:</strong>{submittedData.name}</p>
                    <p><strong>Email:</strong>{submittedData.email}</p>
                    <p><strong>Message:</strong>{submittedData.message}</p>
                </div>
            )}
        </>
    )
}
export default MultifieldFormWithZod