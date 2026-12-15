import { useState } from "react";

const initialValues = {
    username: "",
    email: "",
    password: "",
    country: "",
    subscribe: false,
};

const RegistrationForm = () => {
    const [values, setValues] = useState(initialValues);
    const [submitted, setSubmitted] = useState(null);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setValues((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(values);
        setValues(initialValues);
    };

    return (
        <div>
            <h2>Registration</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>
                        Username:
                        <input
                            type="text"
                            name="username"
                            value={values.username}
                            onChange={handleChange}
                            required
                        />
                    </label>
                </div>

                <div>
                    <label>
                        Email:
                        <input
                            type="email"
                            name="email"
                            value={values.email}
                            onChange={handleChange}
                            required
                        />
                    </label>
                </div>

                <div>
                    <label>
                        Password:
                        <input
                            type="password"
                            name="password"
                            value={values.password}
                            onChange={handleChange}
                            minLength={6}
                            required
                        />
                    </label>
                </div>

                <div>
                    <label>
                        Country:
                        <select
                            name="country"
                            value={values.country}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select a country</option>
                            <option value="Somalia">Somalia</option>
                            <option value="Kenya">Kenya</option>
                            <option value="Ethiopia">Ethiopia</option>
                            <option value="Djibouti">Djibouti</option>
                        </select>
                    </label>
                </div>

                <div>
                    <label>
                        <input
                            type="checkbox"
                            name="subscribe"
                            checked={values.subscribe}
                            onChange={handleChange}
                        />
                        Subscribe to the newsletter
                    </label>
                </div>

                <button type="submit">Register</button>
            </form>

            {submitted && (
                <div>
                    <h3>Submitted data</h3>
                    <p>Username: {submitted.username}</p>
                    <p>Email: {submitted.email}</p>
                    <p>Password: {"•".repeat(submitted.password.length)}</p>
                    <p>Country: {submitted.country}</p>
                    <p>Subscribed: {submitted.subscribe ? "Yes" : "No"}</p>
                </div>
            )}
        </div>
    );
};

export default RegistrationForm;