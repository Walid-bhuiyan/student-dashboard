import PropTypes from "prop-types"

interface formFieldProps {
    id: string,
    label: string,
    hint: string,
    value: string,
    error?: string,
    onChange: (value: string) => void
}

export default function FormField({ id, label, hint, value, error, onChange }: formFieldProps) {
    return (
        <div className={error ? "field wrong" : "field"}>
            <label htmlFor={id}>{label}</label>
            <p id={id + "Hint"} className="hint">{hint}</p>
            <input
                id={id}
                type="text"
                autoComplete="off"
                value={value}
                aria-invalid={error ? true : false}
                aria-describedby={error ? id + "Error" : id + "Hint"}
                onChange={(e) => onChange(e.target.value)}
            ></input>
            {error && <p id={id + "Error"} className="error">{error}</p>}
        </div>
    )
}

FormField.propTypes = {
    id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
    hint: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
    error: PropTypes.string,
    onChange: PropTypes.func.isRequired
}
