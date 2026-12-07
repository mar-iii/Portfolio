const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const contactLink = document.querySelector(".contact-cta");
const contactDialog = document.querySelector("#contact-dialog");
const contactDialogClose = document.querySelector(".contact-dialog-close");
const copyEmailButton = document.querySelector(".dialog-copy-button");
const copyEmailStatus = document.querySelector(".contact-dialog-status");
const contactEmail = "martinrabanoscanoy@gmail.com";

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    }
  });
}

if (contactLink && contactDialog && contactDialogClose && typeof contactDialog.showModal === "function") {
  contactLink.addEventListener("click", (event) => {
    event.preventDefault();
    contactDialog.showModal();
  });

  contactDialogClose.addEventListener("click", () => contactDialog.close());

  contactDialog.addEventListener("click", (event) => {
    if (event.target === contactDialog) {
      contactDialog.close();
    }
  });

  contactDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      contactDialog.close();
    }
  });
}

if (copyEmailButton && copyEmailStatus) {
  copyEmailButton.addEventListener("click", async () => {
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      copyEmailStatus.textContent = "Clipboard access is unavailable. Select the address above to copy it.";
      return;
    }

    try {
      await navigator.clipboard.writeText(contactEmail);
      copyEmailStatus.textContent = "Email address copied to clipboard.";
    } catch {
      copyEmailStatus.textContent = "Couldn’t copy automatically. Select the address above to copy it.";
    }
  });
}
