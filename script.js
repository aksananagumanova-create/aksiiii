$(document).ready(function () {

  // TEXT, HTML AND CSS CHANGES

  $("#changeTextBtn").click(function () {
    $("#intro-text").text("Éclat helps users discover elegant outfits, useful fashion tips and personal style ideas.");
  });

  $("#changeStyleBtn").click(function () {
    $(".hero-box").css({
      "background-color": "#2b2b2b",
      "color": "white"
    });

    $("#main-title").html("Éclat <span style='color:#ead8cb;'>Fashion</span> Blog");
  });


  // HIDE, SHOW AND TOGGLE

  $("#hideBtn").click(function () {
    $("#text").hide(500);
  });

  $("#showBtn").click(function () {
    $("#text").show(500);
  });

  $("#toggleBtn").click(function () {
    $("#text").toggle(500);
  });


  // FADE EFFECTS

  $("#fadeInBtn").click(function () {
    $("#fadeImg").fadeIn(800);
  });

  $("#fadeOutBtn").click(function () {
    $("#fadeImg").fadeOut(800);
  });

  $("#fadeToggleBtn").click(function () {
    $("#fadeImg").fadeToggle(800);
  });


  // SLIDE PANEL

  $("#panelBtn").click(function () {
    $("#panel").slideToggle(700);
  });


  // DOM MANIPULATION: APPEND, PREPEND, REMOVE

  $("#addBtn").click(function () {
    $("#list").append("<li>Dress</li>");
  });

  $("#topBtn").click(function () {
    $("#list").prepend("<li>Coat</li>");
  });

  $("#removeBtn").click(function () {
    $("#list li:last").remove();
  });


  // CHANGE IMAGE SRC

  $("#imgBtn").click(function () {
    $("#imgChange").attr("src", "images/shoes1.jpg");
    $("#imgChange").attr("alt", "Fashion shoes");
  });


  // CHANGE LINK HREF

  $("#linkBtn").click(function () {
    $("#link").attr("href", "https://www.elle.com/fashion/");
    $("#link").text("Visit ELLE Fashion");
  });


  // CURRENT DATE AND TIME

  $("#dateBtn").click(function () {
    let currentDate = new Date();
    $("#dateTime").text(currentDate.toLocaleString());
  });


  // IMAGE GALLERY

  $(".small").click(function () {
    let selectedImage = $(this).attr("src");

    $("#big").fadeOut(300, function () {
      $("#big").attr("src", selectedImage);
      $("#big").fadeIn(300);
    });

    $(".small").css("border", "none");
    $(this).css("border", "5px solid #7b5e57");
  });


  // ACCORDION MENU

  $(".title").click(function () {
    $(this).next(".content").slideToggle(500);
    $(".content").not($(this).next()).slideUp(500);
  });


  // SORTING TOOL

  $("#sortBtn").click(function () {
    let items = $("#sortList li").get();

    items.sort(function (a, b) {
      return $(a).text().localeCompare($(b).text());
    });

    $.each(items, function (index, item) {
      $("#sortList").append(item);
    });
  });


  // SIMPLE ANIMATION

  $("#moveBtn").click(function () {
    $("#box").animate({
      left: "250px",
      width: "170px",
      height: "170px"
    }, 1000);
  });


  // STEP-BY-STEP ANIMATION

  $("#stepBtn").click(function () {
    $("#box")
      .animate({ left: "260px" }, 600)
      .animate({ top: "100px" }, 600)
      .animate({ width: "70px", height: "70px" }, 600)
      .animate({ left: "0px", top: "0px", width: "110px", height: "110px" }, 600);
  });


  // COMBINED ANIMATION: OPACITY, SIZE AND MOVEMENT

  $("#comboBtn").click(function () {
    $("#box").animate({
      left: "180px",
      opacity: "0.4",
      width: "180px",
      height: "180px"
    }, 1000);
  });


  // RESET BOX

  $("#resetBoxBtn").click(function () {
    $("#box").animate({
      left: "0px",
      top: "0px",
      opacity: "1",
      width: "110px",
      height: "110px"
    }, 600);
  });


  // BOUNCING BALL

  $("#ballBtn").click(function () {
    $("#ball")
      .animate({ left: "85%", top: "10px" }, 600)
      .animate({ left: "70%", top: "130px" }, 600)
      .animate({ left: "50%", top: "10px" }, 600)
      .animate({ left: "30%", top: "130px" }, 600)
      .animate({ left: "0px", top: "70px" }, 600);
  });


  // GUESSING GAME

  let secretNumber = Math.floor(Math.random() * 10) + 1;

  $("#check").click(function () {
    let userGuess = Number($("#input").val());

    if (userGuess < 1 || userGuess > 10 || isNaN(userGuess)) {
      $("#result").text("Please enter a number from 1 to 10.");
      $("#result").css("color", "red");
    } else if (userGuess === secretNumber) {
      $("#result").text("Correct! You found the hidden fashion item.");
      $("#result").css("color", "green");
    } else if (userGuess < secretNumber) {
      $("#result").text("Too low. Try a bigger number.");
      $("#result").css("color", "#7b5e57");
    } else {
      $("#result").text("Too high. Try a smaller number.");
      $("#result").css("color", "#7b5e57");
    }
  });

  $("#restart").click(function () {
    secretNumber = Math.floor(Math.random() * 10) + 1;
    $("#input").val("");
    $("#result").text("Game restarted. Try again!");
    $("#result").css("color", "#2b2b2b");
  });


  // FORM VALIDATION

  $("#contactForm").submit(function (event) {
    event.preventDefault();

    let name = $("#nameInput").val();
    let email = $("#emailInput").val();
    let message = $("#messageInput").val();

    if (name === "" || email === "" || message === "") {
      $("#formResult").text("Please fill in all fields.");
      $("#formResult").css("color", "red");
    } else if (!email.includes("@")) {
      $("#formResult").text("Please enter a valid email address.");
      $("#formResult").css("color", "red");
    } else {
      $("#formResult").text("Thank you! Your message was submitted successfully.");
      $("#formResult").css("color", "green");
      $("#contactForm")[0].reset();
    }
  });


  // BACKGROUND COLOR CHANGE

  $(".colorBtn").click(function () {
    let selectedColor = $(this).data("color");
    $("body").css("background-color", selectedColor);
  });

});