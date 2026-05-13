/**
 * Strata Revenue Attribution Tracker (Vanilla JS)
 * 
 * Inject this script into the <head> of any non-React client site (WordPress, Webflow, Shopify).
 * It will catch `?ref_article=` from the URL and store it in sessionStorage.
 */
(function() {
    try {
        var urlParams = new URLSearchParams(window.location.search);
        var articleRef = urlParams.get('ref_article');
        
        if (articleRef) {
            sessionStorage.setItem('strata_attribution_id', articleRef);
            console.log('[Strata Tracker] Attribution ID captured:', articleRef);
        }
    } catch (e) {
        console.error('[Strata Tracker] Failed to parse URL parameters.', e);
    }
})();
