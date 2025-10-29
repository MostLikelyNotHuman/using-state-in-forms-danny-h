import { useState } from "react";

const FeedbackForm = () => {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        feedback: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }))
    }

    return (
        <div id="feedback-form">
            <h2>Feedback Form</h2>
            <form>
                <div id="name">
                    <label>Name: 
                        <input type="text" name="name" value={formData.name} onChange={handleChange}/>
                    </label>
                </div>
                <br />
                <div id="email">
                    <label>Email: 
                        <input type="email" name="email" value={formData.email} onChange={handleChange}/>
                    </label>  
                </div> 
                <br />
                <div id="feedback">
                    <label>Feedback 
                        <textarea id="feedback-area" name="feedback" maxLength="200" value={formData.feedback} onChange={handleChange}> </textarea>
                    </label>  
                </div>
                <p id="charCounter" name="charCounter" value={formData.feedback.length}>characters {formData.feedback.length}/200</p>
            </form>
            <button id="submit" disabled={!formData.name || !formData.email || !formData.feedback}>Submit</button>
            <div id='display'>
                <p>Name: {formData.name}</p>
                <p>Email: {formData.email}</p>
                <p>Feedback: {formData.feedback}</p>
            </div>
        </div>
    );
};


export default FeedbackForm;