const submitField = document.getElementById("submit");
const submitError = document.getElementById("submitError");
ShowAllitem();
submitField.addEventListener("click", async (Event) => {
  // Default form submission rokna
  Event.preventDefault();
  const name = Namefield.value;
  const number = Numberfield.value;
  const email = Emailfield.value;
  const message = messageField.value;

  if (name === "" || number === "" || email === "" || message === "") {
    document.getElementById("submitError").textContent =
      "please Enter your fields";

    return;
  }
if (name.length > 70 || !/^[A-Za-z]+([ '-][A-Za-z]+)*$/.test(name)) {
    NameError.textContent = "Please Enter Valid Name";
    return;
}
if (!/^[0-9]{10}$/.test(number)) {
    document.getElementById("error").textContent = "Please Enter Valid Number";
    return;
}
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.getElementById("emailError").textContent = "Please Enter Valid Email";
    return;
}
if (message.length > 120) {
    document.getElementById("messageerror").textContent = "Message maximum 120 characters";
    return;
}

  submitError.textContent = "";
  if (userId !== null) {
    await updateuser();
    return;
  }
  window.location.reload();
  // Object create
  let contactData = {
    name: name,
    number: number,
    email: email,
    message: message,
  };
  try {
    const response = await fetch("http://localhost:5000/api/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(contactData),
    });

    const result = await response.json();

    console.log(result);
  } catch (error) {
    console.log("Error:", error);
  }
});
//get api
let userId = null;
function openAdd() {
    userId = null;
    document.getElementById("contactForm").reset();
}
async function ShowAllitem() {
  try {
    const response = await fetch("http://localhost:5000/api/contactUser", {
      method: "get",
      headers: {
        "content-type": "application/json",
      },
    });
    const getresult = await response.json();

    const tablebody = document.getElementById("tableBody");

    let rows = "";

    getresult.data.forEach((user) => {
      rows += `
                    <tr>
          <td>${user.Name}</td>
          <td>${user.Number}</td>
          <td>${user.email}</td>
          <td>${user.message}</td>
        <td>
    <button class="Edit-btn" onclick='editUser(${JSON.stringify(user)})'>Edit</button>
    <button class="delete-btn" onclick="deleteUser(${user.TableID})">delete</button>
</td>
        </tr>
        `;
    });

    tablebody.innerHTML = rows;
    console.log("backent return data", getresult);
  } catch (error) {
    console.log("Api cell error", error);
  }
}
function editUser(user) {
  userId = user.TableID;
  document.getElementById("name").value = user.Name;
  document.getElementById("number").value = user.Number;
  document.getElementById("email").value = user.email;
  document.getElementById("message").value = user.message;

  console.log("Edit function called");
  console.log("User data:", user);

  console.log("User ID:", userId);
  const modal = new bootstrap.Modal(
    document.getElementById("formModal")
);

modal.show();
  
}
//put-api
async function updateuser() {
  const updateData = {
    name: document.getElementById("name").value,
    number: document.getElementById("number").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value,
  };

  const response = await fetch(
    `http://localhost:5000/api/contactUpdate/${userId}`,
    {
      method: "put",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updateData),
    },
  );
  window.location.reload();
  const putresult = await response.json();
  if (!response.ok) {
    console.log("update failed:", putresult);
  }
  console.log("data update successfully");
  ShowAllitem();
}
//delete api
async function deleteUser(userId) {
  console.log("Delete User ID:", userId);
  try {
    const res = await fetch(`http://localhost:5000/api/userDelete/${userId}`, {
      method: "Delete",
      headers: {
        "content-type": "application/json",
      },
    });
    window.location.reload();
    if (!res.ok) {
      console.log("delete resquest failed ");
      return;
    }
    const DeleteData = await response.json();
    console.log(DeleteData.message);
  } catch (error) {
    console.log(error.error);
  }
}
