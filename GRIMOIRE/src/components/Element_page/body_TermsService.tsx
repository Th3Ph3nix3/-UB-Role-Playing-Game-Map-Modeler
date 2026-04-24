import BackButton from "@components/BackButton/Back_Button.tsx"

const Body = function(){
    return <>
        <BackButton/>
        <div className="Services">
            <h1 className="h1_Services">Terms of Service</h1>
            <h3 className="h3_Services">Last updated : April 24, 2026</h3>

            <h2 className="h2_Services">1. Introduction</h2>
            <p className="p_Services">
                Welcome to Atlas. These Terms of Service ("Terms") govern your access to and use of our platform,
                website, and services (collectively, "Atlas"). By creating an account or using Atlas in any way,
                you agree to be bound by these Terms. If you do not agree, please do not use our services.
            </p>
            <p className="p_Services"><strong>Operator :</strong> Atlas Team — contact@atlas.com</p>

            <h2 className="h2_Services">2. Eligibility</h2>
            <p className="p_Services">To use Atlas, you must :</p>
            <ul className="ul_Services">
                <li className="li_Services">Be at least <strong>13 years old</strong> (or the minimum age required by law in your country)</li>
                <li className="li_Services">Have the legal capacity to enter into a binding agreement</li>
                <li className="li_Services">Not have been previously banned or suspended from Atlas</li>
            </ul>
            <p className="p_Services">
                If you are under 18, you confirm that you have obtained the consent of a parent or legal guardian
                to use our services.
            </p>

            <h2 className="h2_Services">3. Account Registration</h2>
            <p className="p_Services">To access most features of Atlas, you must create an account. You agree to :</p>
            <ul className="ul_Services">
                <li className="li_Services">Provide accurate, complete, and up-to-date information during registration</li>
                <li className="li_Services">Keep your login credentials confidential and not share them with anyone</li>
                <li className="li_Services">Notify us immediately at <strong>contact@atlas.com</strong> if you suspect unauthorized use of your account</li>
                <li className="li_Services">Be solely responsible for all activity that occurs under your account</li>
            </ul>
            <p className="p_Services">We reserve the right to refuse registration or suspend any account at our discretion.</p>

            <h2 className="h2_Services">4. Acceptable Use</h2>
            <p className="p_Services">
                You agree to use Atlas only for lawful purposes and in a way that does not infringe the rights
                of others. You must <strong>not</strong> :
            </p>
            <ul className="ul_Services">
                <li className="li_Services">Post or share content that is illegal, harmful, threatening, abusive, defamatory, or offensive</li>
                <li className="li_Services">Impersonate any person or entity</li>
                <li className="li_Services">Attempt to gain unauthorized access to any part of the platform or another user's account</li>
                <li className="li_Services">Use automated tools (bots, scrapers, etc.) to access or collect data from Atlas without our written permission</li>
                <li className="li_Services">Distribute malware, spam, or any content that could damage the platform or its users</li>
                <li className="li_Services">Engage in any activity that disrupts or interferes with the proper functioning of Atlas</li>
            </ul>
            <p className="p_Services">
                We reserve the right to remove any content that violates these rules and to suspend or terminate
                the accounts responsible.
            </p>

            <h2 className="h2_Services">5. User-Generated Content</h2>
            <p className="p_Services">
                Atlas may allow you to create, upload, or share content such as texts, images, or other
                materials ("User Content"). By submitting User Content, you :
            </p>
            <ul className="ul_Services">
                <li className="li_Services">Confirm that you own the rights to that content or have the necessary permissions to share it</li>
                <li className="li_Services">Grant Atlas a non-exclusive, worldwide, royalty-free license to use, display, and distribute your content solely for the purpose of operating and improving the platform</li>
                <li className="li_Services">Remain solely responsible for your content and any consequences of sharing it</li>
            </ul>
            <p className="p_Services">We do not claim ownership of your User Content. You may delete it at any time through your account settings.</p>

            <h2 className="h2_Services">6. Intellectual Property</h2>
            <p className="p_Services">
                All elements of Atlas — including but not limited to the logo, design, graphics, code, and text —
                are the exclusive property of the Atlas Team and are protected by applicable intellectual property laws.
                You may not reproduce, copy, modify, or distribute any part of the platform without our prior written consent.
            </p>

            <h2 className="h2_Services">7. Suspension and Termination</h2>
            <p className="p_Services">
                We reserve the right to suspend or permanently terminate your account, with or without notice,
                if we determine that you have :
            </p>
            <ul className="ul_Services">
                <li className="li_Services">Violated these Terms or any applicable law</li>
                <li className="li_Services">Engaged in behavior harmful to other users or the platform</li>
                <li className="li_Services">Provided false information during registration</li>
            </ul>
            <p className="p_Services">
                You may also delete your account at any time through your account settings. Upon termination,
                your access to the platform will be revoked and your data will be handled in accordance with
                our <strong>Privacy Policy</strong>.
            </p>

            <h2 className="h2_Services">8. Disclaimers</h2>
            <p className="p_Services">
                Atlas is provided <strong>"as is"</strong> and <strong>"as available"</strong> without warranties
                of any kind, either express or implied. We do not guarantee that :
            </p>
            <ul className="ul_Services">
                <li className="li_Services">The platform will be available at all times or free of errors</li>
                <li className="li_Services">The content available on the platform is accurate or complete</li>
                <li className="li_Services">The platform will meet your specific expectations or requirements</li>
            </ul>
            <p className="p_Services">
                To the fullest extent permitted by law, Atlas disclaims all liability for any damages arising
                from your use of the platform, including but not limited to loss of data, loss of profits,
                or service interruptions.
            </p>

            <h2 className="h2_Services">9. Limitation of Liability</h2>
            <p className="p_Services">
                To the maximum extent permitted by applicable law, the Atlas Team shall not be liable for any
                indirect, incidental, special, or consequential damages resulting from your use of or inability
                to use the platform, even if we have been advised of the possibility of such damages.
            </p>
            <p className="p_Services">
                Our total liability for any claim arising out of or relating to these Terms shall not exceed
                the amount you have paid to Atlas in the twelve months preceding the claim, or <strong>€50</strong>,
                whichever is greater.
            </p>

            <h2 className="h2_Services">10. Governing Law and Disputes</h2>
            <p className="p_Services">
                These Terms are governed by and construed in accordance with the laws of <strong>France</strong>,
                without regard to its conflict of law principles. Any dispute arising out of or in connection
                with these Terms shall be subject to the exclusive jurisdiction of the courts of France.
            </p>
            <p className="p_Services">
                If you have a complaint or dispute, we encourage you to contact us first at
                <strong>contact@atlas.com</strong> so we can try to resolve it amicably.
            </p>

            <h2 className="h2_Services">11. Changes to These Terms</h2>
            <p className="p_Services">
                We may update these Terms from time to time to reflect changes in our services or applicable law.
                When we do, we will update the date at the top of this page and notify you by email where required.
                Your continued use of Atlas after any changes constitutes your acceptance of the updated Terms.
            </p>
            <p className="p_Services">We recommend reviewing this page periodically.</p>

            <h2 className="h2_Services">12. Contact</h2>
            <p className="p_Services">If you have any questions about these Terms of Service, please contact us :</p>
            <ul className="ul_Services">
                <li className="li_Services"><strong>Email :</strong> contact@atlas.com</li>
                <li className="li_Services"><strong>Address :</strong> Atlas Team, France</li>
            </ul>
        </div>
    </>
}

export default Body;