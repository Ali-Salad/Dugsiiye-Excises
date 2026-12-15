import { useState } from "react";

const ROLES = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "UI/UX Designer",
  "Product Manager",
];

const SKILLS = [
  "React", "JavaScript", "TypeScript", "Node.js",
  "Python", "Java", "UI Design", "API Development",
];

const initialForm = {
  fullName: "",
  email: "",
  role: "",
  experience: "",
  skills: [],
  agreeToTerms: false,
  notifications: false,
};

// All validation rules live here, one function per field.
// Each returns an error message, or "" when the value is valid.
const validators = {
  fullName: (v) => {
    if (!v.trim()) return "Full name is required";
    if (!/^[\p{L}\s'-]{2,30}$/u.test(v.trim()))
      return "Please enter a valid name (2-30 characters, letters only)";
    return "";
  },
  email: (v) => {
    if (!v) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
      return "Please enter a valid email address";
    return "";
  },
  role: (v) => (v ? "" : "Please select a role"),
  experience: (v) => {
    if (v === "") return "Experience is required";
    const n = Number(v);
    if (Number.isNaN(n) || n < 0 || n > 50)
      return "Please enter valid years of experience (0-50)";
    return "";
  },
  skills: (v) => (v.length > 0 ? "" : "Please select at least one skill"),
  agreeToTerms: (v) => (v ? "" : "You must agree to the terms"),
};

const validateAll = (values) => {
  const result = {};
  for (const name of Object.keys(validators)) {
    const error = validators[name](values[name]);
    if (error) result[name] = error;
  }
  return result;
};

export default function App() {
  const [values, setValues] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Border colour: red = error, green = valid and filled, grey = untouched.
  const fieldClass = (name) => {
    const filled = values[name] !== "";
    const state = errors[name]
      ? "border-red-300 focus:ring-red-500"
      : filled && name in errors
      ? "border-emerald-400 focus:ring-emerald-500"
      : "border-zinc-300 focus:ring-blue-500";
    return `mt-1 block w-full rounded-lg border ${state} px-3 py-2 text-sm focus:outline-none focus:ring-2`;
  };

  const update = (name, newValue) => {
    setSubmitted(false);
    setValues((prev) => ({ ...prev, [name]: newValue }));
    if (validators[name]) {
      setErrors((prev) => ({ ...prev, [name]: validators[name](newValue) }));
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    update(name, type === "checkbox" ? checked : value);
  };

  const toggleSkill = (skill) => {
    const next = values.skills.includes(skill)
      ? values.skills.filter((s) => s !== skill)
      : [...values.skills, skill];
    update("skills", next);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validateAll(values);
    setErrors(found);

    if (Object.keys(found).length === 0) {
      console.log("Form submitted:", values);
      setSubmitted(true);
      setValues(initialForm);
      setErrors({});
    }
  };

  const ErrorText = ({ name }) =>
    errors[name] ? (
      <p className="mt-2 text-sm text-red-600">{errors[name]}</p>
    ) : null;

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md rounded-xl bg-white p-8 shadow-lg ring-1 ring-zinc-900/5">
        <h2 className="mb-8 text-center text-2xl font-semibold text-zinc-900">
          Developer Application Form
        </h2>

        {submitted && (
          <p className="mb-6 rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700">
            Application submitted!
          </p>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-zinc-700">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              name="fullName"
              value={values.fullName}
              onChange={handleChange}
              className={fieldClass("fullName")}
            />
            <ErrorText name="fullName" />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-zinc-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              className={fieldClass("email")}
            />
            <ErrorText name="email" />
          </div>

          <div>
            <label htmlFor="role" className="block text-sm font-medium text-zinc-700">
              Role
            </label>
            <select
              id="role"
              name="role"
              value={values.role}
              onChange={handleChange}
              className={fieldClass("role")}
            >
              <option value="">Select a role</option>
              {ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            <ErrorText name="role" />
          </div>

          <div>
            <label htmlFor="experience" className="block text-sm font-medium text-zinc-700">
              Years of Experience
            </label>
            <input
              id="experience"
              type="number"
              name="experience"
              min="0"
              max="50"
              value={values.experience}
              onChange={handleChange}
              className={fieldClass("experience")}
            />
            <ErrorText name="experience" />
          </div>

          <fieldset>
            <legend className="mb-2 block text-sm font-medium text-zinc-700">
              Skills
            </legend>
            <div className="grid grid-cols-2 gap-4">
              {SKILLS.map((skill) => (
                <label key={skill} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={values.skills.includes(skill)}
                    onChange={() => toggleSkill(skill)}
                    className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-zinc-600">{skill}</span>
                </label>
              ))}
            </div>
            <ErrorText name="skills" />
          </fieldset>

          <div className="flex items-center space-x-2">
            <input
              id="agreeToTerms"
              type="checkbox"
              name="agreeToTerms"
              checked={values.agreeToTerms}
              onChange={handleChange}
              className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="agreeToTerms" className="text-sm text-zinc-700">
              I agree to the terms and conditions
            </label>
          </div>
          <ErrorText name="agreeToTerms" />

          <div className="flex items-center space-x-2">
            <input
              id="notifications"
              type="checkbox"
              name="notifications"
              checked={values.notifications}
              onChange={handleChange}
              className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="notifications" className="text-sm text-zinc-700">
              Receive notifications about new opportunities
            </label>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}