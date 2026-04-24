import BackButton from "@components/BackButton/Back_Button.tsx"

const Body = function(){
    return <>
        <BackButton/>
        <div className="Privacy">
            <h1>Privacy Policy</h1>
            <h3>Last updated : April 24, 2026</h3>

            <h2>1. Introduction</h2>
            <p>Welcome to Atlas. We are committed to protecting your personal data and respecting your privacy. This Privacy Policy explains what data we collect, why we collect it, and how we use it when you use our platform.</p>
            <p>By using Atlas, you agree to the terms described in this document. If you do not agree, please do not use our services.</p>
            <p><b>Data controller :</b> Atlas Team — contact@atlas.com</p>

            <h2>2. Data We Collect</h2>
            <p>Data you provide directly :</p>

            <ul>
                <li>Full name or username</li>
                <li>Email address</li>
                <li>Password (stored encrypted)</li>
                <li>Any content you create or share on the platform</li>
            </ul>

            <h2>3. Why We Collect Your Data</h2>
            <p>We use your data for the following purposes :</p>

            <ul>
                <li>To create and manage your account</li>
                <li>To provide and improve our services</li>
                <li>To send transactional emails (account confirmation, password reset)</li>
                <li>To ensure the security of the platform</li>
                <li>To comply with our legal obligations</li>
            </ul>
            
            <p>We never sell your personal data to third parties.</p>

            <h2>4. How We Store and Protect Your Data</h2>
            <p>Your data is hosted on secure servers located within the European Union. We apply appropriate technical and organizational measures to protect your data against unauthorized access, loss, or disclosure, including encryption, restricted access, and regular security reviews.</p>
            <p>Your data is retained for as long as your account is active. If you delete your account, your personal data will be permanently deleted within 30 days, unless we are required by law to retain it longer.</p>

            <h2>5. Sharing Your Data</h2>
            <p>We do not sell or rent your personal data. We may share it only in the following cases :</p>

            <ul>
                <li>With trusted service providers who help us operate the platform (hosting, email delivery, analytics), under strict confidentiality agreements</li>
                <li>If required by law, court order, or governmental authority</li>
                <li>To protect the rights, safety, or property of Atlas or its users</li>
            </ul>

            <h2>6. Your Rights (GDPR)</h2>
            <p>As a user based in the European Union, you have the following rights regarding your personal data :</p>

            <ul>
                <li><b>Right of access</b> — you can request a copy of the data we hold about you</li>
                <li><b>Right of rectification</b> — you can ask us to correct inaccurate data</li>
                <li><b>Right to erasure</b> — you can request that we delete your data ("right to be forgotten")</li>
                <li><b>Right to data portability</b> — you can request your data in a structured, machine-readable format</li>
                <li><b>Right to object</b> — you can object to the processing of your data in certain circumstances</li>
                <li><b>Right to restrict processing</b> — you can ask us to limit how we use your data</li>
            </ul>
            
            <p>To exercise any of these rights, please contact us at : <b>privacy@atlas.com</b></p>
            <p>We will respond to your request within 30 days. If you believe your rights have not been respected, you also have the right to lodge a complaint with the <b>CNIL</b> (Commission Nationale de l'Informatique et des Libertés) at www.cnil.fr.</p>

            <h2>7. Changes to This Policy</h2>
            <p>We may update this Privacy Policy from time to time. When we do, we will notify you by updating the date at the top of this page and, where appropriate, by sending you an email. We encourage you to review this page periodically.</p>

            <h2>8. Contact</h2>
            <p>If you have any questions about this Privacy Policy or the way we handle your data, please contact us :</p>
            <p><b>Email :</b> privacy@atlas.com</p>
            <p><b>Address :</b> Atlas Team, France</p>
        </div>
    </>
}

export default Body;