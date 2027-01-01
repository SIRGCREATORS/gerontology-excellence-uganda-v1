const categories = {
  books: {
    title: "Books & printed materials",
    description: "Printed books and learning materials"
  },
  digital: {
    title: "Digital resources",
    description: "E-books, guides, and downloadable learning materials"
  },
  shirts: {
    title: "Shirts",
    description: "Available shirts, sizes, and styles"
  },
  capes: {
    title: "Capes",
    description: "Available cape designs and sizes"
  },
  other: {
    title: "More items",
    description: "Other items in the growing G'ADR collection"
  }
};

const categoryKey = new URLSearchParams(window.location.search).get("category");
const category = categories[categoryKey];
const categoryTitle = document.getElementById("category-title");
const categoryDescription = document.getElementById("category-description");
const productList = document.getElementById("product-list");
const catalogStatus = document.getElementById("catalog-status");

if (!category) {
  categoryTitle.textContent = "Category not found";
  categoryDescription.textContent = "Choose a collection from the Library.";
  catalogStatus.textContent = "This collection is not available.";
} else {
  categoryTitle.textContent = category.title;
  categoryDescription.textContent = category.description;
  document.title = `${category.title} | G'ADR Library`;

  fetch("library-products.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Catalog request failed with status ${response.status}.`);
      }

      return response.json();
    })
    .then((catalog) => {
      if (!catalog || !Array.isArray(catalog.products)) {
        throw new Error("The catalog data must contain a products array.");
      }

      const products = catalog.products.filter((product) => product.category === categoryKey);
      if (products.some((product) => !product.name || !product.description || !product.price)) {
        throw new Error("Each product needs a name, description, and price.");
      }

      if (products.length === 0) {
        catalogStatus.textContent = "There are no items listed in this collection yet. Please check back or contact the team.";
        return;
      }

      catalogStatus.remove();
      products.forEach((product) => {
        const card = document.createElement("article");
        card.className = "bg-white rounded-2xl overflow-hidden shadow-sm";

        if (product.image) {
          const image = document.createElement("img");
          image.src = product.image;
          image.alt = product.name;
          image.loading = "lazy";
          image.className = "w-full h-56 object-cover";
          card.appendChild(image);
        }

        const content = document.createElement("div");
        content.className = "p-6";

        const name = document.createElement("h2");
        name.className = "font-headline-md text-headline-md text-primary";
        name.textContent = product.name;
        content.appendChild(name);

        const description = document.createElement("p");
        description.className = "mt-3 text-on-surface-variant";
        description.textContent = product.description;
        content.appendChild(description);

        const price = document.createElement("p");
        price.className = "mt-4 font-label-lg text-primary";
        price.textContent = product.price;
        content.appendChild(price);

        const orderLink = document.createElement("a");
        const subject = encodeURIComponent(`Library order inquiry: ${product.name}`);
        const body = encodeURIComponent(`Hello, I am interested in ${product.name}. Please share payment and delivery details.`);
        orderLink.href = `mailto:info@gadr-training.ug?subject=${subject}&body=${body}`;
        orderLink.className = "inline-flex items-center gap-2 mt-5 text-secondary font-label-lg";
        orderLink.textContent = categoryKey === "digital" ? "Ask about this digital item" : "Ask about this item";
        content.appendChild(orderLink);
        card.appendChild(content);
        productList.appendChild(card);
      });
    })
    .catch((error) => {
      console.error("Unable to load the library catalog.", error);
      catalogStatus.textContent = "The catalog could not be loaded. Please try again later or contact the team.";
    });
}
