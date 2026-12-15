import { useForm } from "react-hook-form";

const grades = [9, 10, 11, 12];

const subjects = [
  { value: "math", label: "Mathematics" },
  { value: "science", label: "Science" },
  { value: "english", label: "English" },
];

const StudentReg = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      studentName: "",
      email: "",
      gradeLevel: "",
      subjects: [],
    },
  });

  const onSubmit = (data) => {
    console.log("Form submitted:", data);
    alert("Registration successful!\n" + JSON.stringify(data, null, 2));
    reset();
  };

  return (
    <div className="mx-auto mt-10 max-w-md rounded-lg bg-white p-6 shadow-md">
      <h2 className="mb-6 text-2xl font-bold">Student Registration</h2>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {/* Student Name */}
        <div>
          <label htmlFor="studentName" className="mb-1 block text-sm font-medium">
            Student Name
          </label>
          <input
            id="studentName"
            aria-invalid={!!errors.studentName}
            {...register("studentName", {
              required: "Name is required",
              pattern: {
                value: /^[\p{L}\s]+$/u,
                message: "Only letters and spaces are allowed",
              },
              validate: (value) =>
                value.trim().length >= 2 || "Name must be at least 2 characters",
            })}
            className="w-full rounded border p-2"
          />
          {errors.studentName && (
            <p className="mt-1 text-sm text-red-500">
              {errors.studentName.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            aria-invalid={!!errors.email}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email format",
              },
            })}
            className="w-full rounded border p-2"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* Grade Level */}
        <div>
          <label htmlFor="gradeLevel" className="mb-1 block text-sm font-medium">
            Grade Level
          </label>
          <select
            id="gradeLevel"
            aria-invalid={!!errors.gradeLevel}
            {...register("gradeLevel", { required: "Please select a grade" })}
            className="w-full rounded border p-2"
          >
            <option value="">Select Grade</option>
            {grades.map((grade) => (
              <option key={grade} value={grade}>
                Grade {grade}
              </option>
            ))}
          </select>
          {errors.gradeLevel && (
            <p className="mt-1 text-sm text-red-500">
              {errors.gradeLevel.message}
            </p>
          )}
        </div>

        {/* Subjects Interest */}
        <fieldset>
          <legend className="mb-2 block text-sm font-medium">
            Subjects Interest
          </legend>
          <div className="space-y-2">
            {subjects.map((subject) => (
              <label key={subject.value} className="flex items-center">
                <input
                  type="checkbox"
                  value={subject.value}
                  {...register("subjects", {
                    validate: (value) =>
                      value.length > 0 || "Select at least one subject",
                  })}
                  className="mr-2"
                />
                {subject.label}
              </label>
            ))}
          </div>
          {errors.subjects && (
            <p className="mt-1 text-sm text-red-500">
              {errors.subjects.message}
            </p>
          )}
        </fieldset>

        {/* Submit */}
        <button
          type="submit"
          className="w-full rounded bg-rose-500 py-2 text-white hover:bg-rose-600"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default StudentReg;