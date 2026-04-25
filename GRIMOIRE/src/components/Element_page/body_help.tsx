import BackButton from "@components/BackButton/Back_Button.tsx"

const Body = function(){
    return <>
        <BackButton/>
        <div className="OtherPage">
            <h1 className="h1_OtherPage">Help Center</h1>
            <h3 className="h3_OtherPage">Last updated: April 24, 2026</h3>

            <h2 className="h2_OtherPage">1. Introduction</h2>
            <p className="p_OtherPage">
                Welcome to the Atlas Help Center. This page is designed to help you find answers to the
                most common questions about our platform, and to guide you toward the right support channel
                if you need further assistance.
            </p>
            <p className="p_OtherPage">
                If you cannot find the answer you are looking for here, do not hesitate to contact us
                directly — our team is here to help.
            </p>
            <h2 className="h2_OtherPage">2. Getting Started</h2>

            <p className="p_OtherPage"><strong>Creating an Account</strong></p>
            <p className="p_OtherPage">
                To create an account on Atlas, click the <strong>Create your account</strong> button on the homepage
                and fill in the registration form with your name, email address, and a secure password.
                You will receive a confirmation email to verify your account.
            </p>

            <p className="p_OtherPage"><strong>Logging In</strong></p>
            <p className="p_OtherPage">
                Click the <strong>Log in</strong> button on the homepage and enter your email address and
                password. If you have forgotten your password, click <strong>Forgot password?</strong> to
                receive a reset link by email.
            </p>

            <p className="p_OtherPage"><strong>Navigating the Platform</strong></p>
            <p className="p_OtherPage">
                Once logged in, you can explore the platform using the navigation menu at the top of the
                page. From there, you can access your worlds, explore other worlds, and manage your
                account settings.
            </p>

            <h2 className="h2_OtherPage">3. Managing Your Account</h2>

            <p className="p_OtherPage"><strong>Updating Your Profile</strong></p>
            <p className="p_OtherPage">
                You can update your username at any time through your account settings.
            </p>

            <p className="p_OtherPage"><strong>Changing Your Password</strong></p>
            <p className="p_OtherPage">
                To change your password you will be asked to enter your current password before setting a new one.
            </p>

            <p className="p_OtherPage"><strong>Deleting Your Account</strong></p>
            <p className="p_OtherPage">
                If you wish to permanently delete your account, go to your account settings and select <strong>Delete my account</strong>. Please note that this action is irreversible and all
                your data will be permanently removed within 30 days, in accordance with our Privacy Policy.
            </p>

            <h2 className="h2_OtherPage">4. Worlds</h2>

            <p className="p_OtherPage"><strong>What is a World ?</strong></p>
            <p className="p_OtherPage">
                A world is a shared space on Atlas where users can interact and see the same map for your role-playing games. Each world has its own settings, members, and content. You can create or join multiple worlds depending on your needs.
            </p>

            <p className="p_OtherPage"><strong>How to Join a World</strong></p>
            <p className="p_OtherPage">
                To join a world, click the <strong>Join a world</strong> button in the navigation menu
                and enter the world's password defined by the administrator.
            </p>

            <p className="p_OtherPage"><strong>How to Create a World</strong></p>
            <p className="p_OtherPage">
                You can create a new world from your dashboard by clicking <strong>Create a world</strong> and following the setup steps.
            </p>

            {/* <p className="p_OtherPage">Leaving a World</p>
            <p className="p_OtherPage">
                You can leave a world at any time by going to the world's settings and selecting
                <strong>Leave this world</strong>. Your contributions within the world may remain
                visible depending on the world's settings.
            </p> */}

            <h2 className="h2_OtherPage">5. Technical Issues</h2>

            <p className="p_OtherPage"><strong>The Platform is Not Loading</strong></p>
            <p className="p_OtherPage">
                If Atlas is not loading correctly, try the following steps:
            </p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage">Clear your browser cache and cookies</li>
                <li className="li_OtherPage">Disable browser extensions that may interfere with the platform</li>
                <li className="li_OtherPage">Try a different browser or device</li>
                <li className="li_OtherPage">Check your internet connection</li>
            </ul>

            <p className="p_OtherPage"><strong>I Cannot Log In</strong></p>
            <p className="p_OtherPage">
                If you are having trouble logging in:
            </p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage">Make sure you are using the correct email address and password</li>
                <li className="li_OtherPage">Reset your password using the <strong>Forgot password ?</strong> link</li>
                <li className="li_OtherPage">Check that your account has not been suspended by contacting our support team</li>
            </ul>

            <p className="p_OtherPage"><strong>I Did Not Receive a Confirmation Email</strong></p>
            <p className="p_OtherPage">
                If you did not receive your confirmation email:
            </p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage">Check your spam or junk mail folder</li>
                <li className="li_OtherPage">Make sure you entered the correct email address during registration</li>
                <li className="li_OtherPage">Contact us at <strong>contact@atlas.com</strong> to request a new confirmation email</li>
            </ul>

            <h2 className="h2_OtherPage">6. Billing and Subscriptions</h2>

            <p className="p_OtherPage"><strong>Available Plans</strong></p>
            <p className="p_OtherPage">
                Atlas offers different subscription plans depending on your needs. You can view the
                details of each plan on the pricing page.
            </p>

            <p className="p_OtherPage"><strong>Upgrading or Downgrading Your Plan</strong></p>
            <p className="p_OtherPage">
                You can change your subscription plan at any time from your account settings under <strong>Subscription</strong>. Changes will take effect at the start of your next
                billing cycle.
            </p>

            <p className="p_OtherPage"><strong>Requesting a Refund</strong></p>
            <p className="p_OtherPage">
                If you believe you are entitled to a refund, please contact our billing team at <strong>billing@atlas.com</strong> within 14 days of your payment. We will review
                your request and respond as quickly as possible.
            </p>

            <h2 className="h2_OtherPage">7. Contact Our Team</h2>
            <p className="p_OtherPage">
                If you could not find the answer to your question in this Help Center, our team is
                available to assist you. Please use the appropriate contact address depending on your request:
            </p>
            <ul className="ul_OtherPage">
                <li className="li_OtherPage">
                    <strong>General enquiries:</strong> contact@atlas.com
                </li>
                <li className="li_OtherPage">
                    <strong>Privacy and data:</strong> privacy@atlas.com
                </li>
                <li className="li_OtherPage">
                    <strong>Copyright claims:</strong> copyright@atlas.com
                </li>
                <li className="li_OtherPage">
                    <strong>Accessibility:</strong> accessibility@atlas.com
                </li>
                <li className="li_OtherPage">
                    <strong>Community moderation:</strong> moderation@atlas.com
                </li>
                <li className="li_OtherPage">
                    <strong>Billing and subscriptions:</strong> billing@atlas.com
                </li>
            </ul>
            <p className="p_OtherPage">
                We aim to respond to all requests within <strong>3 to 5 business days</strong>.
            </p>

            <h2 className="h2_OtherPage">8. Changes to This Page</h2>
            <p className="p_OtherPage">
                We may update this Help Center from time to time to reflect changes in our platform
                or services. When we do, we will update the date at the top of this page.
            </p>
        </div>
    </>
}

export default Body;