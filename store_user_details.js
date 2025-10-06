/**
 * PostHog User Details Capture Utility
 * 
 * Automatically extracts user information from URL query parameters and stores them
 * in PostHog analytics. This script should be included on pages where you want to
 * capture user details from URL parameters.
 * 
 * URL parameters included as an example:
 * - email: User's email address
 * - first_name: User's first name
 * - last_name: User's last name
 * 
 * You can customize the parameter names as needed.
 * 
 * Example URL: https://example.com/?email=user@example.com&first_name=John&last_name=Doe
 */

(async () => {
  try {
    // Wait for PostHog to be available on the global window object
    // This prevents race conditions where this script loads before PostHog
    console.log('Waiting for PostHog to initialize...');
    while (!window.hasOwnProperty("posthog")) {
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    console.log('PostHog detected, processing user details...');

    // Create a Proxy wrapper around URLSearchParams for cleaner parameter access
    // This allows us to use params.email instead of params.get('email')
    const params = new Proxy(new URLSearchParams(window.location.search), {
      get: (searchParams, prop) => searchParams.get(prop),
    });

    // Extract and set email address if present in URL parameters
    const emailAddress = params.email;
    if (emailAddress) {
      posthog.people.set({ email: emailAddress });
      console.log('✓ Email address captured and set in PostHog:', emailAddress);
    }

    // Extract and set first name if present in URL parameters
    const firstName = params.first_name;
    if (firstName) {
      posthog.people.set({ first_name: firstName });
      console.log('✓ First name captured and set in PostHog:', firstName);
    }

    // Extract and set last name if present in URL parameters
    // FIXED: Previously was incorrectly reading from params.first_name
    const lastName = params.last_name;
    if (lastName) {
      posthog.people.set({ last_name: lastName });
      console.log('✓ Last name captured and set in PostHog:', lastName);
    }

    // Capture browser user agent information
    // This helps with analytics and debugging user experience issues
    const userAgent = navigator.userAgent;
    if (userAgent && userAgent.length > 0) {
      posthog.capture('user_agent_captured', {
        $set_once: { user_agent: userAgent },
      });
      console.log('✓ User agent captured and sent to PostHog');
    }

    // Log completion
    const capturedParams = [emailAddress, firstName, lastName].filter(Boolean);
    if (capturedParams.length > 0) {
      console.log(`PostHog user details capture completed. Processed ${capturedParams.length} parameter(s).`);
    } else {
      console.log('No user detail parameters found in URL.');
    }

  } catch (error) {
    console.error('Error in PostHog user details capture:', error);
  }
})();