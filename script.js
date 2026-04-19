let table = document.querySelector("table");
let caption = document.querySelector("caption");
let tableHead = document.querySelector("thead");
let tablebody = document.querySelector("tbody");
let tableFooter = document.querySelector("tfoot");

let linkCaption = document.createElement("a");
linkCaption.href = "https://jsonplaceholder.typicode.com/users";
linkCaption.target = "blank";
let textCaption = document.createTextNode("Go To Websit Placholder");

linkCaption.appendChild(textCaption);
caption.appendChild(linkCaption);

fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((repositories) => {
    repositories.forEach((data) => {
      const trCell = document.createElement("tr");

      const cells = [
        data.id,
        data.name,
        data.username,
        data.email,
        data.address.street,
        data.address.suite,
        data.address.city,
        data.phone,
        data.website,
        data.company.name,
        data.company.catchPhrase,
      ];

      cells.forEach((value) => {
        let tdCell = document.createElement("td");
        tdCell.textContent = value;
        trCell.appendChild(tdCell);
      });

      tablebody.appendChild(trCell);
    });

    table.appendChild(tablebody);
  });
