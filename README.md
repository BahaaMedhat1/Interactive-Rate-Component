![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23F7DF1E.svg?style=for-the-badge&logo=javascript&logoColor=black)

# Frontend Mentor - Interactive rating component solution

This is a solution to the [Interactive rating component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the app depending on their device's screen size
- See hover states for all interactive elements on the page
- Select and submit a number rating
- See the "Thank you" card state after submitting a rating

### Screenshot

![Solution Screenshot](./images/preview.png)

> **Note**: Add your local screenshot path above to display your project image.

### Links

- **Solution URL:** [GitHub Repository](https://github.com/BahaaMedhat1/Interactive-Rate-Component)
- **Live Site URL:** [Live Preview Link](https://bahaamedhat1.github.io/Interactive-Rate-Component/)

---

## My process

### Built with

- Semantic HTML5 markup
- CSS Custom Properties (Variables)
- Flexbox
- Mobile-first workflow
- **Vanilla JavaScript** (DOM Manipulation & Event Listeners)

### What I learned

In this project, I implemented **Event Delegation** to handle the rating selection efficiently. Instead of attaching multiple listeners, I used a single listener on the parent container.

I'm proud of this logic for managing the active state:

```js
// Using Event Delegation to manage active states
ratingLstCon.addEventListener("click", function (event) {
  if (event.target.className != "rating-number") return null;

  rateValue = +event.target.textContent;

  // Clean up previous active states and set the new one
  ratingLstEl.forEach((element) => element.classList.remove("active"));
  event.target.classList.add("active");
});
```

## Author

- Linkedin - [Bahaa Wanas](https://www.linkedin.com/in/bahaa-wanas-9797b923a)
- Frontend Mentor - [@BahaaMedhat1](https://www.frontendmentor.io/profile/BahaaMedhat1)
