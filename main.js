const urlUF = "https://servicodados.ibge.gov.br/api/v1/localidades/estados";
const uf = document.getElementById("uf");
const cidade = document.getElementById("cidade");

uf.addEventListener("change", async function () {
  const urlCidades =
    "https://servicodados.ibge.gov.br/api/v1/localidades/estados/" +
    uf.value +
    "/municipios";
  const request = await fetch(urlCidades);
  const response = await request.json();

  let options = "";
  response.forEach(function (cidades) {
    options += "<option>" + cidades.nome + "</option>";
  });
  cidade.innerHTML = options;
});

window.addEventListener("load", async () => {
  const request = await fetch(urlUF);
  const response = await request.json();

  const options = document.createElement("optgroup");
  options.setAttribute("label", "Estados");
  response.forEach(function (uf) {
    options.innerHTML += "<option>" + uf.sigla + "</option>";
  });
  uf.append(options);
});

moment.locale("pt-br");
ChangeDate = () => getLocalStorageDate();

const getLocalStorageDate = () => {
  return JSON.parse(localStorage.getItem("dbUser")) ?? [];
};
moment(ChangeDate()).format("L");
console.log(moment());

const createRow = (User, index) => {
  const newRow = document.createElement("tr");
  newRow.innerHTML = `
      <td>${User.name}</td>
      <td>${User.email}</td>
      <td>${User.DataDeNascimento}</td>
      <td>${User.uf}</td>
      <td>${User.cidade}</td>
      <td>${User.male === true ? "Masculino" : "Feminino"}</td>
      <td>${User.checkbox === true ? "Sim" : "Não"}</td>
      <td><button type="button" class="buttongreen" id="edit-${index}" data-action="edit">Editar</button></td>
      <td><button type="button" class="buttonred" id="delete-${index}" data-action="delete">Excluir</button></td>
  `;
  document.querySelector("#tableUser>tbody").appendChild(newRow);
};

const clearTable = () => {
  const rows = document.querySelectorAll("#tableUser>tbody tr");
  rows.forEach((row) => row.parentNode.removeChild(row));
};

const updateTable = () => {
  const dbUser = readUser();
  clearTable();
  dbUser.forEach(createRow);
};

const getLocalStorage = () => {
  return JSON.parse(localStorage.getItem("dbUser")) ?? [];
};

const setLocalStorage = (dbUser) =>
  localStorage.setItem("dbUser", JSON.stringify(dbUser));

//CRUD Delete
const deleteUser = (index) => {
  const dbUser = readUser();
  dbUser.splice(index, 1);
  setLocalStorage(dbUser);
};

//CRUD Update
const updateUser = (index, User) => {
  const dbUser = readUser();
  dbUser[index] = User;
  setLocalStorage(dbUser);
};

//CRUD Read "duplicado"
const readUser = () => getLocalStorage();

//CRUD Create
const createUser = (User) => {
  const dbUser = getLocalStorage();
  dbUser.push(User);
  console.log(dbUser);
  setLocalStorage(dbUser);
};

const isValidFields = () => {
  return document.getElementById("form").reportValidity();
};

const clearFields = () => {
  const fields = document.querySelectorAll(".form-control");
  fields.forEach((field) => (field.value, (field.checked = "")));
};

const saveUser = () => {
  if (isValidFields()) {
    const User = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      DataDeNascimento: document.getElementById("DataDeNascimento").value,
      uf: document.getElementById("uf").value,
      cidade: document.getElementById("cidade").value,
      checkbox: document.getElementById("checkbox").checked,
      male: document.getElementById("male").checked,
    };
    const index = document.getElementById("name").dataset.index;
    if (index == "new") {
      createUser(User);
      updateTable();
      clearFields();
    } else {
      updateUser(index, User);
      updateTable();
      clearFields();
    }
  }
};

const fillFields = (User) => {
  document.getElementById("name").value = User.name;
  document.getElementById("email").value = User.email;
  document.getElementById("DataDeNascimento").value = User.DataDeNascimento;
  document.getElementById("uf").value = User.uf;
  document.getElementById("cidade").value = User.cidade;
  document.getElementById("checkbox").checked = User.checkbox;
  document.getElementById("male").checked = User.male;
  document.getElementById("name").dataset.index = User.index;
};

const editUser = (index) => {
  const User = readUser()[index];
  User.index = index;
  fillFields(User);
};

const editDelete = (event) => {
  if (event.target.type == "button") {
    const [action, index] = event.target.id.split("-");

    if (action == "edit") {
      editUser(index);
    } else {
      const User = readUser()[index];
      const response = confirm(
        `Deseja reamente excluir o usuário ${User.name}`
      );
      if (response) {
        deleteUser(index);
        updateTable();
      }
    }
  }
};

//botão salvar os dados
const element = document.getElementById("submit");
element.addEventListener("click", saveUser);

updateTable();

document
  .querySelector("#tableUser>tbody")
  .addEventListener("click", editDelete);
