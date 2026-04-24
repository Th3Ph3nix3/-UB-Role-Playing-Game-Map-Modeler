import BackButton from "@components/BackButton/Back_Button.tsx"

const Body = function(){
    return <>
        <BackButton/>
        <div className="OtherPage">
            <h1 className="h1_OtherPage">Cookie Policy</h1>
            <p className="p_OtherPage"><strong>Last updated : April 24, 2026</strong></p>

            <h2 className="h2_OtherPage">1. Introduction</h2>
            <p className="p_OtherPage">
                This Cookie Policy explains what cookies are, how Atlas uses them, and what choices you have
                regarding their use. By continuing to use our platform, you consent to the use of cookies
                as described in this policy.
            </p>
            <p className="p_OtherPage"><strong>Operator :</strong> Atlas Team — contact@atlas.com</p>

            <h2 className="h2_OtherPage">2. What Are Cookies?</h2>
            <p className="p_OtherPage">
                Cookies are small text files that are stored on your device (computer, tablet, or smartphone)
                when you visit a website. They allow the website to remember your actions and preferences over
                a period of time, so you don't have to re-enter them whenever you come back to the site or
                browse from one page to another.
            </p>

            <h2 className="h2_OtherPage">3. Types of Cookies We Use</h2>

            <p className="h3_OtherPage"><b>Session Cookies</b></p>
            <p className="p_OtherPage">
                These cookies are temporary and are automatically deleted when you close your browser. They
                are used to maintain your session while you navigate the platform.
            </p>

            <h2 className="h2_OtherPage">5. How Long Do Cookies Last?</h2>
            <p className="p_OtherPage">The duration of cookies varies depending on their type :</p>
                <p className="p_OtherPage"><strong>Session cookies</strong> expire when you close your browser</p>

            <h2 className="h2_OtherPage">6. Managing and Disabling Cookies</h2>
            <p className="p_OtherPage">
                You have the right to accept or refuse cookies at any time. You can manage your cookie
                preferences through :
            </p>

            <p className="p_OtherPage"><strong>Your Browser Settings</strong></p>
            <p className="p_OtherPage">
                Most browsers allow you to view, manage, and delete cookies through their settings.
                Here are links to the cookie management pages of the most common browsers :
            </p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage">Google Chrome</li>
                <li className="li_OtherPage">Mozilla Firefox</li>
                <li className="li_OtherPage">Safari</li>
                <li className="li_OtherPage">Microsoft Edge</li>
            </ul>
            <p className="p_OtherPage">
                Please note that disabling certain cookies may affect the functionality of the platform
                and prevent some features from working correctly.
            </p>

            <h2 className="h2_OtherPage">7. Your Rights (GDPR)</h2>
            <p className="p_OtherPage">As a user based in the European Union, you have the right to :</p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage">Be informed about the cookies we use and their purpose</li>
                <li className="li_OtherPage">Give or withdraw your consent to non-essential cookies at any time</li>
                <li className="li_OtherPage">Request access to the data collected through cookies</li>
                <li className="li_OtherPage">Request the deletion of data associated with your cookies</li>
            </ul>
            <p className="p_OtherPage">
                To exercise these rights, please contact us at <strong>privacy@atlas.com</strong> or refer
                to our <strong>Privacy Policy</strong> for more details.
            </p>

            <h2 className="h2_OtherPage">8. Changes to This Policy</h2>
            <p className="p_OtherPage">
                We may update this Cookie Policy from time to time to reflect changes in our practices or
                applicable law. When we do, we will update the date at the top of this page. We encourage
                you to review this page periodically.
            </p>

            <h2 className="h2_OtherPage">9. Contact</h2>
            <p className="p_OtherPage">If you have any questions about our use of cookies, please contact us :</p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage"><strong>Email :</strong> privacy@atlas.com</li>
                <li className="li_OtherPage"><strong>Address :</strong> Atlas Team, France</li>
            </ul>
        </div>
    </>
}

export default Body;