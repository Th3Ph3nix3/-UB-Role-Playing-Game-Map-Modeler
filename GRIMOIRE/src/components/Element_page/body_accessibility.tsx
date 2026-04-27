import BackButton from "@components/BackButton/Back_Button.tsx"

const Body = function(){
    return <>
        <BackButton/>
        <div className="OtherPage">
            <h1 className="h1_OtherPage">Accessibility Statement</h1>
            <h3 className="h3_OtherPage">Last updated: April 24, 2026</h3>

            <h2 className="h2_OtherPage">1. Introduction</h2>
            <p className="p_OtherPage">
                Atlas is committed to making its platform accessible to everyone, including people with
                disabilities. We believe that the web should be available to all, and we continuously work
                to improve the accessibility of our platform in accordance with recognized international standards.
            </p>
            <p className="p_OtherPage"><strong>Operator:</strong> Atlas Team — contact@atlas.com</p>

            <h2 className="h2_OtherPage">3. Measures We Take</h2>
            <p className="p_OtherPage">
                To support accessibility, Atlas takes the following measures:
            </p>

            <p className="p_OtherPage"> <strong>Visual Accessibility</strong></p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage">Sufficient color contrast between text and background</li>
                <li className="li_OtherPage">Alternative text provided for all meaningful images</li>
                <li className="li_OtherPage">No content that relies solely on color to convey information</li>
            </ul>

            <p className="p_OtherPage"><strong>Keyboard Accessibility</strong></p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage">All interactive elements are accessible via keyboard navigation</li>
                <li className="li_OtherPage">Visible focus indicators on all interactive elements</li>
                <li className="li_OtherPage">No keyboard traps that prevent users from navigating freely</li>
            </ul>

            <p className="p_OtherPage"><strong>Screen Reader Compatibility</strong></p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage">Proper use of semantic HTML elements</li>
                <li className="li_OtherPage">ARIA labels and roles applied where necessary</li>
                <li className="li_OtherPage">Meaningful page titles and heading structure</li>
            </ul>

            <p className="p_OtherPage">Content Readability</p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage">Clear and simple language used throughout the platform</li>
                <li className="li_OtherPage">Consistent and predictable navigation across all pages</li>
                <li className="li_OtherPage">Error messages that clearly describe the issue and how to fix it</li>
            </ul>

            <h2 className="h2_OtherPage">4. Known Limitations</h2>
            <p className="p_OtherPage">
                Despite our best efforts, some parts of Atlas may not yet fully meet accessibility standards.
                We are actively working to identify and resolve these issues. Known limitations include:
            </p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage">Some older pages may have incomplete alternative text for images</li>
                <li className="li_OtherPage">Certain interactive components may not be fully optimized for all screen readers</li>
                <li className="li_OtherPage">Some third-party content embedded in the platform may not meet our accessibility standards</li>
            </ul>
            <p className="p_OtherPage">
                We are committed to addressing these limitations as quickly as possible.
            </p>

            <h2 className="h2_OtherPage">7. Feedback and Contact</h2>
            <p className="p_OtherPage">
                We welcome your feedback on the accessibility of Atlas. If you experience any barriers while
                using our platform, or if you need content in an alternative format, please let us know and
                we will do our best to accommodate your needs.
            </p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage"><strong>Email:</strong> accessibility@atlas.com</li>
                <li className="li_OtherPage">
                    <strong>Response time:</strong> We aim to respond to accessibility-related requests
                    within <strong>5 business days</strong>.
                </li>
            </ul>

            <h2 className="h2_OtherPage">9. Changes to This Statement</h2>
            <p className="p_OtherPage">
                We may update this Accessibility Statement from time to time to reflect improvements made
                to the platform or changes in applicable standards. When we do, we will update the date
                at the top of this page.
            </p>

            <h2 className="h2_OtherPage">10. Contact</h2>
            <p className="p_OtherPage">
                For any accessibility-related questions or requests, please contact us:
            </p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage"><strong>Email:</strong> accessibility@atlas.com</li>
                <li className="li_OtherPage"><strong>Address:</strong> Atlas Team, France</li>
            </ul>
        </div>
    </>
}

export default Body;