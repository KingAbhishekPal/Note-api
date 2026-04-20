const addbtn = document.querySelector("#addbtn");
const refreshbtn = document.querySelector("#refreshbtn");
const items = document.querySelector("#items");
const description = document.querySelector("#descriptions");
const listContainer = document.querySelector(".ListCon");
const ErrorMessage = document.querySelector("#error-msg")
function AddData() {
    const data = {
        title: items.value,
        description: description.value
    }
    fetch("http://localhost:3000/notes/api", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data)
    }).then(res => {
        if (res.ok) {
            ErrorMessage.textContent = "Data Added Successfully";
            
            items.value = "";
            description.value = "";

            setTimeout(() => {
                ErrorMessage.innerText = "";
            }, 1000);

            ShowData();
        }
        else {
            ErrorMessage.textContent = "Something went wrong";
        }

    })
        .catch(error => {
            alert(`${error}`)
        })
}

// get method handling 
function ShowData() {
    fetch("http://localhost:3000/notes/api")
        .then(res => {
            if (res.ok) {
                ErrorMessage.textContent = "Data Fatch Successfully";
                return res.json()

            }
            else {
                ErrorMessage.textContent = "Somthing went worng";
            }

        }).then((data) => {
            let html = ''
            data.data.forEach(item => {
                html += `
                <div class="listItems">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <div class="button-group">
                        <button onclick="DeleteData('${item._id}')">Delete</button>
                        <button onclick="UpdateData('${item._id}')">Update</button>
                    </div>
                </div>`;
            });

            listContainer.innerHTML = html;

        }).catch(error => {
            alert(`${error}`)
        })
}
// delete method handling 
function DeleteData(id) {
    fetch(`http://localhost:3000/notes/api/${id}`, {
        method: "DELETE"
    })
        .then(res => {
            if (res.ok) {
                ErrorMessage.textContent = "Data Deleted Successfully";
                ShowData();

            }
            else {
                ErrorMessage.textContent = "Somthing Went Worng";
            }
        }).catch(error => {
            alert(`${error}`)
        })
}
// update method handling 
function UpdateData(id) {
    const newTitle = prompt("Enter new title..");
    const newDescription = prompt("Enete new description...")
    fetch(`http://localhost:3000/notes/api/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title: newTitle,
            description: newDescription
        })
    })
        .then(res => {
            if (res.ok) {
                ErrorMessage.textContent = "Data Updated Successfully";
                ShowData();
            }
            else {
                ErrorMessage.textContent = "Somthing Went Wrong";
            }
        }).catch(error => {
            alert(`${error}`)
        })
}

refreshbtn.addEventListener("click", ShowData)
addbtn.addEventListener("click", AddData)
