import useForm from "./UseForm";

const COUNTRIES = [
    "Afghanistan", "Algeria", "Australia", "Bangladesh", "Belgium", "Brazil",
    "Canada", "China", "Djibouti", "Egypt", "Eritrea", "Ethiopia", "France",
    "Germany", "Ghana", "India", "Indonesia", "Iran", "Iraq", "Italy", "Japan",
    "Jordan", "Kenya", "Kuwait", "Lebanon", "Libya", "Malaysia", "Mexico",
    "Morocco", "Netherlands", "Nigeria", "Norway", "Oman", "Pakistan",
    "Qatar", "Russia", "Saudi Arabia", "Somalia", "South Africa", "Spain",
    "Sudan", "Sweden", "Tanzania", "Turkey", "Uganda", "United Arab Emirates",
    "United Kingdom", "United States", "Yemen",
];

const ContactForm = ({ onAddContact }) => {
    const { values, handleChange, resetForm } = useForm({
        name: "",
        email: "",
        phone: "",
        mother: "",
        father: "",
        country: "",
        city: "",
        nationality: "",
        message: "",
    });

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log("Form Data:", values);
        onAddContact({ id: crypto.randomUUID(), ...values });
        resetForm();
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>
                    Name:
                    <input
                        type="text"
                        name="name"
                        value={values.name}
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
                    Phone:
                    <input
                        type="tel"
                        name="phone"
                        value={values.phone}
                        onChange={handleChange}
                        required
                    />
                </label>
            </div>

            <div>
                <label>
                    Mother:
                    <input
                        type="text"
                        name="mother"
                        value={values.mother}
                        onChange={handleChange}
                        required
                    />
                </label>
            </div>

            <div>
                <label>
                    Father:
                    <input
                        type="text"
                        name="father"
                        value={values.father}
                        onChange={handleChange}
                        required
                    />
                </label>
            </div>

            <div>
                <label>
                    country:
                    <select
                        name="country"
                        value={values.country}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select a country</option>
                        {COUNTRIES.map((country) => (
                            <option key={country} value={country}>
                                {country}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            <div>
                <label>
                    City:
                    <input
                        type="text"
                        name="city"
                        value={values.city}
                        onChange={handleChange}
                        required
                    />
                </label>
            </div>

            <div>
                <label>
                    Nationality:
                    <input
                        type="text"
                        name="nationality"
                        value={values.nationality}
                        onChange={handleChange}
                        required
                    />
                </label>
            </div>

            <div>
                <label>
                    Message:
                    <textarea
                        name="message"
                        value={values.message}
                        onChange={handleChange}
                        required
                    />
                </label>
            </div>

            <button type="submit">Submit</button>
        </form>
    );
};

export default ContactForm;