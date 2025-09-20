function autoPokeBack() {
  // Get all buttons with aria-label="Poke Back"
  const buttons = document.querySelectorAll('[aria-label="Poke Back"]');

  buttons.forEach(btn => {
    btn.click();
    console.log(new Date().toLocaleTimeString(), "Poked back!");
  });

  if (!buttons?.length) console.log("No Victims Found")
    
  // Run again every 3 seconds
  setTimeout(autoPokeBack, 3000);
}

// Start it
autoPokeBack();
