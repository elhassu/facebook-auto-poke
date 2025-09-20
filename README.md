# Facebook Auto Poke Back

A lightweight JavaScript snippet that automatically clicks all **“Poke Back”** buttons on Facebook.  
Run it directly in your browser console or save it as a bookmarklet to poke back friends automatically.

---

## Usage

### Option 1: Run in Console
1. Open the [Facebook Pokes page](https://facebook.com/pokes).
2. Press **F12** (or `Ctrl+Shift+I` / `Cmd+Opt+I`) to open DevTools.
3. Go to the **Console** tab.
4. Paste the snippet below from the index.js file

Option 2: Bookmarklet

1. Create a new bookmark in your browser.
2. Set the URL to:
```
javascript:(function(){function autoPokeBack(){const buttons=document.querySelectorAll('[aria-label="Poke Back"]');buttons.forEach(btn=>{btn.click();console.log(new Date().toLocaleTimeString(),"Poked back!");});if(!buttons?.length)console.log("No Victims Found");setTimeout(autoPokeBack,3000);}autoPokeBack();})();
```
3. While on the pokes page, click the bookmark to activate.

## How to stop the script

Simply refresh the page, fastest and easiest way to stop the script

## Disclaimer

This script is provided for educational purposes only.
Automating actions may violate Facebook’s Terms of Service.
Use responsibly and at your own risk.
