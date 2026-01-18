document.getElementById("movie-form").addEventListener("submit",add_movie)
function add_movie(e){
    const title=document.getElementById("title").value
    const director=document.getElementById("director").value
    const year=document.getElementById("year").value
    if (title === "" || director === "" || year === "") {
    alert("Please fill all fields");
    return;
  }
  const tableBody = document.getElementById("movie-list");
  const row = document.createElement("tr");
 console.log(title,director,year)
  row.innerHTML = `
    <td>${title}</td>
    <td>${director}</td>
    <td>${year}</td>
    <td>
      <button class="btn btn-danger btn-sm delete">X</button>
    </td>
  `;

  tableBody.appendChild(row);

  clearFields();
}
// Clear input fields
function clearFields() {
  document.getElementById("title").value = "";
  document.getElementById("director").value = "";
  document.getElementById("year").value = "";
}