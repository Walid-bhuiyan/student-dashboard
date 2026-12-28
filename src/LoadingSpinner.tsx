import PropTypes from "prop-types"

interface loadingSpinnerProps {
    message: string
}

export default function LoadingSpinner({ message }: loadingSpinnerProps) {
    return (
        <div className="loading" role="status">
            <span className="spinner"></span>
            {message}
        </div>
    )
}

LoadingSpinner.propTypes = {
    message: PropTypes.string.isRequired
}
