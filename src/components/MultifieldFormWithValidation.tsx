import {useState} from "react";

type FormValues = {
    name: string,
    email: string,
    message: string
}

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

const MultifieldFormWithValidation = () => {
    const [values, setValues] = useState<FormValues>(initialValues);
    const [errors, setErrors] = useState<FormErrors>({});
    const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

    const validateForm = (values: FormValues): FormErrors => {
        const errors: FormErrors = {};

        if (!values.name.trim()) {
            errors.name = "Name is required";
        }
        if (!values.email.trim() || !emailRegex.test(values.email)) {
            errors.email = "Email is required";
        }
        if (!values.message.trim() || values.message.length < 5) {
            errors.message = "Message must be at least 5 characters";
        }
        return errors;
    }



    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setValues((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: undefined }));
    }

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();

        const validationErrors = validateForm(values);

        if ( Object.keys(validationErrors).length > 0 ) {
            setErrors(validationErrors);
            setSubmittedData(null);
            return;
        }

        setSubmittedData(values);
        setValues(initialValues);
        setErrors({});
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
export default MultifieldFormWithValidation