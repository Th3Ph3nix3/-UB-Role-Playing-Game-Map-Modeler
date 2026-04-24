import BackButton from "@components/BackButton/Back_Button.tsx"

const Body = function(){
    return <>
        <BackButton/>
        <div className="Privacy">
            <h1 className="h1_Privacy">Privacy Policy</h1>
            <h3 className="h3_Privacy">Last updated : April 24, 2026</h3>

            <h2 className="h2_Privacy">1. Introduction</h2>
            <p className="p_Privacy">Welcome to Atlas. We are committed to protecting your personal data and respecting your privacy. This Privacy Policy explains what data we collect, why we collect it, and how we use it when you use our platform.</p>
            <p className="p_Privacy">By using Atlas, you agree to the terms described in this document. If you do not agree, please do not use our services.</p>
            <p className="p_Privacy"><b>Data controller :</b> Atlas Team — contact@atlas.com</p>

            <h2 className="h2_Privacy">2. Data We Collect</h2>
            <p className="p_Privacy">Data you provide directly :</p>

            <ul className="ul_Privacy">
                <li className="li_Privacy">Full name or username</li>
                <li className="li_Privacy">Email address</li>
                <li className="li_Privacy">Password (stored encrypted)</li>
                <li className="li_Privacy">Any content you create or share on the platform</li>
            </ul>

            <h2 className="h2_Privacy">3. Why We Collect Your Data</h2>
            <p className="p_Privacy">We use your data for the following purposes :</p>

            <ul className="ul_Privacy">
                <li className="li_Privacy">To create and manage your account</li>
                <li className="li_Privacy">To provide and improve our services</li>
                <li className="li_Privacy">To send transactional emails (account confirmation, password reset)</li>
                <li className="li_Privacy">To ensure the security of the platform</li>
                <li className="li_Privacy">To comply with our legal obligations</li>
            </ul>
            
            <p className="p_Privacy">We never sell your personal data to third parties.</p>

            <h2 className="h2_Privacy">4. How We Store and Protect Your Data</h2>
            <p className="p_Privacy">Your data is hosted on secure servers located within the European Union. We apply appropriate technical and organizational measures to protect your data against unauthorized access, loss, or disclosure, including encryption, restricted access, and regular security reviews.</p>
            <p className="p_Privacy">Your data is retained for as long as your account is active. If you delete your account, your personal data will be permanently deleted within 30 days, unless we are required by law to retain it longer.</p>

            <h2 className="h2_Privacy">5. Sharing Your Data</h2>
            <p className="p_Privacy">We do not sell or rent your personal data. We may share it only in the following cases :</p>

            <ul className="ul_Privacy">
                <li className="li_Privacy">With trusted service providers who help us operate the platform (hosting, email delivery, analytics), under strict confidentiality agreements</li>
                <li className="li_Privacy">If required by law, court order, or governmental authority</li>
                <li className="li_Privacy">To protect the rights, safety, or property of Atlas or its users</li>
            </ul>

            <h2 className="h2_Privacy">6. Your Rights (GDPR)</h2>
            <p className="p_Privacy">As a user based in the European Union, you have the following rights regarding your personal data :</p>

            <ul className="ul_Privacy">
                <li className="li_Privacy"><b>Right of access</b> — you can request a copy of the data we hold about you</li>
                <li className="li_Privacy"><b>Right of rectification</b> — you can ask us to correct inaccurate data</li>
                <li className="li_Privacy"><b>Right to erasure</b> — you can request that we delete your data ("right to be forgotten")</li>
                <li className="li_Privacy"><b>Right to data portability</b> — you can request your data in a structured, machine-readable format</li>
                <li className="li_Privacy"><b>Right to object</b> — you can object to the processing of your data in certain circumstances</li>
                <li className="li_Privacy"><b>Right to restrict processing</b> — you can ask us to limit how we use your data</li>
            </ul>
            
            <p className="p_Privacy">To exercise any of these rights, please contact us at : <b>privacy@atlas.com</b></p>
            <p className="p_Privacy">We will respond to your request within 30 days. If you believe your rights have not been respected, you also have the right to lodge a complaint with the <b>CNIL</b> (Commission Nationale de l'Informatique et des Libertés) at www.cnil.fr.</p>

            <h2 className="h2_Privacy">7. Changes to This Policy</h2>
            <p className="p_Privacy">We may update this Privacy Policy from time to time. When we do, we will notify you by updating the date at the top of this page and, where appropriate, by sending you an email. We encourage you to review this page periodically.</p>

            <h2 className="h2_Privacy">8. Contact</h2>
            <p className="p_Privacy">If you have any questions about this Privacy Policy or the way we handle your data, please contact us :</p>
            <p className="p_Privacy"><b>Email :</b> privacy@atlas.com</p>
            <p className="p_Privacy"><b>Address :</b> Atlas Team, France</p>
        </div>
    </>
}

export default Body;