$(function() {
  // Initial pet information
  var pet_info = { name: "Sonny", weight: 50, happiness: 70, hunger: 50 };

  // Check if pet image exists, if not, create and animate it
  if ($('.pet-image').length === 0) {
    $('<img>', {
      class: 'pet-image',
      src: 'https://cdn.glitch.global/acf1fe96-84ac-4d61-96e6-f7e9d078f94b/dinogutchi_2-removebg-preview.png?v=1700123770205'
    }).appendTo('.pet-image-container').animate({ opacity: 1 }, 1000);
  }

  // Apply initial blur effect to the pet image
  $('.pet-image').css('filter', 'blur(1px)');

  // Create the Rest button
  $('<button>', {
    class: 'rest-button',
    text: 'Rest Time'
  }).insertAfter('.treat-button');

  // Create GIF image element with initial hidden state
  var gifElement = $('<img>', {
    class: 'gif-image',
    src: 'https://cdn.glitch.global/acf1fe96-84ac-4d61-96e6-f7e9d078f94b/GIF_Tamo.gif?v=1700463707500',
    style: 'display:none;'  // Initially hide the GIF
  }).appendTo('.pet-image-container');

  // Update pet info on HTML
  checkAndUpdatePetInfoInHtml();

  // Attach click event handlers to buttons
  $('.treat-button').click(clickedTreatButton);
  $('.play-button').click(clickedPlayButton);
  $('.exercise-button').click(clickedExerciseButton);
  $('.custom-button').click(clickedAdventureButton);
  $('.rest-button').click(clickedRestButton);

  // Function to handle Treat button click
  function clickedTreatButton() {
    pet_info.happiness += 8;
    pet_info.weight += 5;
    pet_info.hunger -= 5;
    updateNotification("Yum! Sonny enjoyed the treat.");
    handleBlur();
    displayGif();
    checkAndUpdatePetInfoInHtml();
    checkWeightAndHungerZeroAlert();
  }

  // Function to handle Play button click
  function clickedPlayButton() {
    pet_info.happiness += 12;
    pet_info.weight -= 3;
    pet_info.hunger += 5;
    updateNotification("Fun playtime! Sonny is happy.");
    handleBlur();
    displayGif();
    checkAndUpdatePetInfoInHtml();
    checkWeightAndHungerZeroAlert();
  }

  // Function to handle Exercise button click
  function clickedExerciseButton() {
    pet_info.happiness -= 10;
    pet_info.weight -= 6;
    pet_info.hunger += 8;
    updateNotification("Exercise time! Sonny is getting fit.");
    handleBlur();
    displayGif();
    checkAndUpdatePetInfoInHtml();
    checkWeightAndHungerZeroAlert();
  }

  // Function to handle Adventure button click
  function clickedAdventureButton() {
    pet_info.happiness += 15;
    pet_info.weight -= 8;
    pet_info.hunger += 10;
    updateNotification("Epic adventure! Sonny had a great time.");
    handleBlur();
    displayGif();
    checkAndUpdatePetInfoInHtml();
    checkWeightAndHungerZeroAlert();
  }

  // Function to handle Rest button click
  function clickedRestButton() {
    pet_info.happiness += 5;
    pet_info.weight += 2;
    pet_info.hunger -= 2;
    updateNotification("Rest time! Sonny is recharged.");
    handleBlur();
    checkAndUpdatePetInfoInHtml();
  }

  // Function to handle the blur effect
  function handleBlur() {
    $('.pet-image').css('filter', 'none');
    setTimeout(function() {
      $('.pet-image').css('filter', 'blur(1px)');
    }, 2000);
  }

  // Function to display GIF for a certain duration
  function displayGif() {
    gifElement.show().delay(3000).fadeOut();
  }

  // Function to update pet information in HTML
  function checkAndUpdatePetInfoInHtml() {
    checkWeightAndHappinessBeforeUpdating();
    updatePetInfoInHtml();
  }

  // Function to check and handle zero values for weight and hunger
  function checkWeightAndHappinessBeforeUpdating() {
    if (pet_info.weight < 0) {
      pet_info.weight = 0;
    }
    if (pet_info.happiness < 0) {
      pet_info.happiness = 0;
    }
    if (pet_info.hunger < 0) {
      pet_info.hunger = 0;
    }
  }

  // Function to check and handle zero values for weight and hunger with an alert
  function checkWeightAndHungerZeroAlert() {
    if (pet_info.weight <= 0 || pet_info.hunger === 100) {
      alert("Alert! Danger! Feed Sonny!");
    }
  }

  // Function to update the notification message with fade-in and fade-out effects
  function updateNotification(message) {
    $('.notification').text(message).fadeIn().delay(2000).fadeOut();
  }

  // Function to update pet information on HTML elements
  function updatePetInfoInHtml() {
    $('.name').text(pet_info.name);
    $('.weight').text(pet_info.weight);
    $('.happiness').text(pet_info.happiness);
    $('.hunger').text(pet_info.hunger);
  }
});
