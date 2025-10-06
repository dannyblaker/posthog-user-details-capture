# PostHog User Details Capture

A lightweight client-side JavaScript utility that automatically captures user details from URL query parameters and stores them in PostHog analytics.

## 🚀 Features

- **Automatic URL Parameter Extraction**: Captures `email`, `first_name`, and `last_name` from URL query parameters
- **PostHog Integration**: Seamlessly stores user data in PostHog for analytics and user tracking
- **Browser Information**: Automatically captures user agent data for enhanced analytics
- **Race Condition Safe**: Waits for PostHog to initialize before attempting to capture data
- **Zero Dependencies**: Pure JavaScript with no external dependencies (except PostHog)
- **Error Handling**: Comprehensive error handling with detailed console logging

## 📋 Prerequisites

- PostHog must be loaded and available on your website
- Modern browser with support for:
  - `async/await`
  - `Proxy`
  - `URLSearchParams`

## 🛠️ Installation

### Option 1: Direct Script Include

1. Download `store_user_details.js`
2. Include it in your HTML after PostHog initialization:

```html
<!-- Include PostHog first -->
<script>
  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]);var n=t;if("undefined"!=typeof n)for(var p=0;p<o.length;p++){var r=o[p];r in n&&(n=n[r])}}(p=t.createElement("script")).type="text/javascript",p.async=!0,p.src=s.api_host+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",p=["capture","register","register_once","unregister","identify","alias","reset","opt_out_capturing","has_opted_out_capturing","opt_in_capturing","isFeatureEnabled","onFeatureFlags","getSurveys","getActiveMatchingSurveys","renderSurvey","canRenderSurvey","getNextSurveyStep","_addCaptureHook","get_property","get_distinct_id","get_session_id","get_session_replay_url","startSessionRecording","stopSessionRecording","sessionRecordingStarted","loadToolbar","get_feature_flag","feature_flags","get_config","set_config"],r=0;r<p.length;r++)g(u,p[r]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
  posthog.init('YOUR_PROJECT_API_KEY', {api_host: 'https://app.posthog.com'})
</script>

<!-- Include this script after PostHog -->
<script src="store_user_details.js"></script>
```

### Option 2: CDN/Module Import

```html
<script src="https://your-cdn.com/store_user_details.js"></script>
```

## 🎯 Usage

Once the script is loaded, it automatically processes URL parameters when the page loads.

### URL Format

Structure your URLs with the following query parameters:

```
https://yoursite.com/page?email=user@example.com&first_name=John&last_name=Doe
```

### Supported Parameters

| Parameter | Description | Example |
|-----------|-------------|---------|
| `email` | User's email address | `user@example.com` |
| `first_name` | User's first name | `John` |
| `last_name` | User's last name | `Doe` |

### Example URLs

```
https://yoursite.com/?email=john.doe@example.com&first_name=John&last_name=Doe
https://yoursite.com/landing?email=jane@company.com&first_name=Jane
https://yoursite.com/signup?email=user@domain.com&last_name=Smith
```

## 📊 PostHog Data Structure

The script stores data in PostHog using the following structure:

### User Properties (via `posthog.people.set()`)
- `email`: User's email address
- `first_name`: User's first name  
- `last_name`: User's last name

### Events (via `posthog.capture()`)
- Event: `user_agent_captured`
- Properties: `{ user_agent: "browser user agent string" }`

## 🔧 Configuration

The script works out-of-the-box with default settings. However, you can modify the behavior by editing the source code:

### Customizing Parameters

To capture additional URL parameters, add them to the script:

```javascript
// Add after the existing parameter captures
const customField = params.custom_field;
if (customField) {
  posthog.people.set({ custom_field: customField });
  console.log('✓ Custom field captured:', customField);
}
```

### Modifying PostHog Event Names

Change the user agent capture event name:

```javascript
posthog.capture('your_custom_event_name', {
  $set_once: { user_agent: userAgent },
});
```

## 🐛 Debugging

The script provides detailed console logging to help with debugging:

```javascript
// Enable console logging (already enabled by default)
// Check browser console for messages like:
// "✓ Email address captured and set in PostHog: user@example.com"
// "✓ First name captured and set in PostHog: John"
// "PostHog user details capture completed. Processed 3 parameter(s)."
```

## ⚠️ Error Handling

The script includes comprehensive error handling:

- **PostHog Not Found**: Waits up to reasonable time for PostHog to load
- **Invalid Parameters**: Safely handles missing or malformed URL parameters
- **Execution Errors**: Catches and logs any runtime errors to console

## 🔒 Privacy Considerations

- This script processes URL parameters that may contain personal information
- Ensure you have proper consent for collecting and storing user data
- Consider GDPR, CCPA, and other privacy regulations
- URL parameters may be logged in server access logs and browser history

## 🧪 Testing

### Manual Testing

1. Load a page with the script included
2. Add query parameters to the URL: `?email=test@example.com&first_name=Test&last_name=User`
3. Check browser console for success messages
4. Verify data appears in your PostHog dashboard

### Automated Testing

```javascript
// Example test setup (using your preferred testing framework)
// Mock PostHog and test parameter extraction
```


## 🔗 Related Projects

- [PostHog](https://posthog.com/) - Product analytics platform
- [PostHog JavaScript SDK](https://posthog.com/docs/libraries/js) - Official PostHog JavaScript library

