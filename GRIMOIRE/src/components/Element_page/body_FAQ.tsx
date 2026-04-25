import BackButton from "@components/BackButton/Back_Button.tsx"

const Body = function(){
    return <>
        <BackButton/>
        <div className="OtherPage">
            <h1 className="h1_OtherPage">Frequently Asked Questions</h1>
            <h3 className="h3_OtherPage">Last updated: April 24, 2026</h3>

            <h2 className="h2_OtherPage">General</h2>

            <p className="p_OtherPage"><strong>Q : What is Atlas?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>Atlas is a web application designed to support tabletop role-playing game players and their
                game masters. It provides an interactive map tool to help everyone better visualize their
                environment and bring their adventures to life.
            </p>

            <p className="p_OtherPage"><strong>Q : Is Atlas free to use?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>Yes, Atlas is completely free. No subscription is required and the platform is open to
                everyone without any restrictions.
            </p>

            <p className="p_OtherPage"><strong>Q : What languages is Atlas available in?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>Atlas is currently available in English. However, a French version may be introduced in
                the future as we continue to develop the platform.
            </p>

            <p className="p_OtherPage"><strong>Q : Is Atlas available on mobile?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>Yes, Atlas is designed to be fully responsive and compatible with all screen resolutions,
                including smartphones and tablets.
            </p>

            <h2 className="h2_OtherPage">Account</h2>

            <p className="p_OtherPage"><strong>Q : How do I create an account?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>To create an account, click the <strong>Sign in</strong> button on the homepage and fill
                in the registration form with your name, email address, and a secure password. You will
                receive a confirmation email to verify your account.
            </p>

            <p className="p_OtherPage"><strong>Q : How do I reset my password?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>On the login page, click <strong>Forgot password?</strong> and enter your email address.
                You will receive a password reset link by email within a few minutes. Be sure to check
                your spam folder if you do not see it in your inbox.
            </p>

            <p className="p_OtherPage"><strong>Q : Can I change my username?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>Yes, you can update your username at any time from your account settings under
                <strong>Profile</strong>.
            </p>

            <p className="p_OtherPage"><strong>Q : Can I have multiple accounts?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>You may create multiple accounts as long as each one uses different credentials. However,
                creating additional accounts to bypass a suspension or ban is strictly prohibited and may
                result in all associated accounts being permanently terminated.
            </p>

            <p className="p_OtherPage"><strong>Q : How do I delete my account?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>You can permanently delete your account from your account settings by selecting
                <strong>Delete my account</strong>. Please note that this action is irreversible and all
                your data will be permanently removed within 30 days, in accordance with our Privacy Policy.
            </p>

            <p className="p_OtherPage"><strong>Q : Why has my account been suspended?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>If your account has been suspended, it means that one or more violations of our Community
                Rules or Terms of Service were detected. If you believe this decision was made in error,
                please contact our moderation team at <strong>moderation@atlas.com</strong>.
            </p>

            <h2 className="h2_OtherPage">Worlds</h2>

            <p className="p_OtherPage"><strong>Q : What is a world?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>A world is a shared space on Atlas where a game master and their players can collaborate
                around an interactive map. Each world represents a unique campaign or adventure environment.
            </p>

            <p className="p_OtherPage"><strong>Q : How do I join a world?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>To join a world, you need the password provided by the world's game master. Enter it when
                prompted after clicking <strong>Join a world</strong> in the navigation menu.
            </p>

            <p className="p_OtherPage"><strong>Q : How do I create my own world?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>You can create a new world from your dashboard by clicking <strong>Create a world</strong>
                and following the setup steps. You will be able to configure your map, set a password,
                and invite your players.
            </p>

            <p className="p_OtherPage"><strong>Q : Can I be part of multiple worlds at the same time?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>Yes, you can join and participate in as many worlds as you like simultaneously, as long as
                you have the required password for each one.
            </p>

            <p className="p_OtherPage"><strong>Q : How do I leave a world?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>You can leave a world at any time by going to the world's settings and selecting
                <strong>Leave this world</strong>. Your contributions within the world may remain
                visible depending on the world's configuration.
            </p>

            <p className="p_OtherPage"><strong>Q : Can I make my world private?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>All worlds on Atlas are private by default and protected by a password. Only users who
                have been given the password by the game master can access the world.
            </p>

            <h2 className="h2_OtherPage">Safety &amp; Moderation</h2>

            <p className="p_OtherPage"><strong>Q : How do I report a user?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>You can report a user or their content by using the report button available on every
                profile and post. Our moderation team will review all reports as quickly as possible.
                You can also contact us directly at <strong>moderation@atlas.com</strong>.
            </p>

            <p className="p_OtherPage"><strong>Q : How do I block someone?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>You can block another user from their profile page. Once blocked, they will no longer
                be able to interact with you or view your profile.
            </p>

            <p className="p_OtherPage"><strong>Q : What happens after I submit a report?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>Once your report is submitted, our moderation team reviews it and takes appropriate action.
                This may include removing the content, issuing a warning, or suspending the account in
                question. You will be notified of the outcome when relevant.
            </p>

            <p className="p_OtherPage"><strong>Q : How do I contact the moderation team?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>You can reach our moderation team at any time by sending an email to
                <strong>moderation@atlas.com</strong>. We aim to respond within 3 to 5 business days.
            </p>

            <h2 className="h2_OtherPage">Technical</h2>

            <p className="p_OtherPage"><strong>Q : Why is the platform not loading?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>If Atlas is not loading correctly, please try the following steps:
            </p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage">Check your internet connection</li>
                <li className="li_OtherPage">Temporarily disable your VPN or any browser extensions that may interfere with the platform</li>
                <li className="li_OtherPage">Reload the page and try again</li>
                <li className="li_OtherPage">If the issue persists, clear your browser cache and cookies</li>
            </ul>

            <p className="p_OtherPage"><strong>Q : Which browsers are supported?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>Atlas is compatible with all modern browsers, including Google Chrome, Mozilla Firefox,
                Safari, and Microsoft Edge. We recommend keeping your browser up to date for the best
                experience.
            </p>

            <p className="p_OtherPage"><strong>Q : How do I clear my cache?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>You can perform a forced reload to clear temporary files quickly:
            </p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage">On Windows and Linux: press <strong>Ctrl + F5</strong></li>
                <li className="li_OtherPage">On Mac: press <strong>Cmd + Shift + R</strong></li>
            </ul>
            <p className="p_OtherPage">
                For a full cache clear, go to your browser settings and delete cached images and files
                from the privacy or history section.
            </p>

            <p className="p_OtherPage"><strong>Q : Is my data secure?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>Yes, your data is protected by industry-standard security measures including encryption,
                restricted access controls, and secure connections. We also recommend keeping your browser
                and device up to date to ensure the best level of protection on your end. For more details,
                please refer to our <strong>Privacy Policy</strong>.
            </p>

            <h2 className="h2_OtherPage">Billing</h2>

            <p className="p_OtherPage"><strong>Q : What subscription plans are available?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>Atlas is entirely free to use. There are no subscription plans, no premium tiers, and
                no hidden fees. All features are available to every user at no cost.
            </p>

            <p className="p_OtherPage"><strong>Q : Can I get a refund?</strong></p>
            <p className="p_Paragraph">
                <strong>A : </strong>Since Atlas is completely free, no payments are required and therefore no refunds are
                applicable. If you have been charged by mistake, please contact us immediately at
                <strong>billing@atlas.com</strong>.
            </p>

            <h2 className="h2_OtherPage">Still Need Help?</h2>
            <p className="p_OtherPage">
                If you could not find the answer to your question, our team is here to help. Please
                reach out using the appropriate contact address below:
            </p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage"><strong>General enquiries:</strong> contact@atlas.com</li>
                <li className="li_OtherPage"><strong>Privacy and data:</strong> privacy@atlas.com</li>
                <li className="li_OtherPage"><strong>Copyright claims:</strong> copyright@atlas.com</li>
                <li className="li_OtherPage"><strong>Accessibility:</strong> accessibility@atlas.com</li>
                <li className="li_OtherPage"><strong>Community moderation:</strong> moderation@atlas.com</li>
                <li className="li_OtherPage"><strong>Billing:</strong> billing@atlas.com</li>
            </ul>
            <p className="p_OtherPage">
                We aim to respond to all requests within <strong>3 to 5 business days</strong>.
            </p>
        </div>
    </>
}

export default Body;