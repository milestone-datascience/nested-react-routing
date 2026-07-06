export function CoursePage({ heading, detail, image }) {
    return (
        <div className="course">

            <img
                src={image}
                alt={heading}
                className="course-image"
            />
            <h1>{heading}</h1>

            <p>{detail}</p>
        </div>
    )
}