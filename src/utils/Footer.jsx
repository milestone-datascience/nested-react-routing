export function Footer() {
    return (
        <div className="f-row">
            <div className="social">
                <h1>Company Name</h1>
                <ul>

                    <li>
                        <a href="https://facebook.com" target="_blank" rel="noreferrer">
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                                alt="Facebook"
                            />
                            Facebook
                        </a>
                    </li>

                    <li>
                        <a href="https://instagram.com" target="_blank" rel="noreferrer">
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/733/733558.png"
                                alt="Instagram"
                            />
                            Instagram
                        </a>
                    </li>

                    <li>
                        <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/733/733561.png"
                                alt="LinkedIn"
                            />
                            LinkedIn
                        </a>
                    </li>

                    <li>
                        <a href="https://twitter.com" target="_blank" rel="noreferrer">
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/733/733579.png"
                                alt="Twitter"
                            />
                            Twitter
                        </a>
                    </li>

                    <li>
                        <a href="https://youtube.com" target="_blank" rel="noreferrer">
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/733/733646.png"
                                alt="YouTube"
                            />
                            YouTube
                        </a>
                    </li>

                    <li>
                        <a href="https://github.com" target="_blank" rel="noreferrer">
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/733/733553.png"
                                alt="GitHub"
                            />
                            GitHub
                        </a>
                    </li>

                </ul>
            </div>

            <div className="feedback">
                <h1>Give Us your Valuable Feedback</h1>
                <form>
                    <div>
                        <label>Your Name :</label>
                        <input type="text" />
                    </div>
                    <div>
                        <label>Your Message :</label>
                        <textarea></textarea>
                    </div>
                    <button type="submit">Submit</button>
                </form>
            </div>
        </div>
    )
}
