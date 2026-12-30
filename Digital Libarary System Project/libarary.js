
let books = JSON.parse(localStorage.getItem("books")) || [
    {id:1,title:"Atomic Habits",author:"James Clear",category:"Business",copies:5},
    {id:2,title:"Clean Code",author:"Robert Martin",category:"Technology",copies:4},
    {id:3,title:"The Silent Patient",author:"Alex Michaelides",category:"Fiction",copies:3},
    {id:4,title:"Deep Work",author:"Cal Newport",category:"Business",copies:4}
];

let members = JSON.parse(localStorage.getItem("members")) || [
    {id:1,name:"Aarav Sharma",email:"aarav@gmail.com"},
    {id:2,name:"Ananya Patel",email:"ananya@gmail.com"}
];

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function saveData() {
    localStorage.setItem("books",JSON.stringify(books));
    localStorage.setItem("members",JSON.stringify(members));
    localStorage.setItem("transactions",JSON.stringify(transactions));
    renderAll();
}

function showPage(page) {
    document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
    document.getElementById(page).classList.add("active");

    document.getElementById("heading").textContent =
        page.charAt(0).toUpperCase()+page.slice(1);

    renderAll();
}

function notify(message) {
    let toast=document.getElementById("toast");
    toast.textContent=message;
    toast.classList.add("show");

    setTimeout(()=>toast.classList.remove("show"),2500);
}

function getIssued(bookId) {
    return transactions.filter(t=>t.bookId===bookId&&!t.returned).length;
}

function getAvailable(book) {
    return Math.max(0,book.copies-getIssued(book.id));
}

function getStatus(t) {
    if(t.returned) return "Returned";
    return new Date(t.due)<new Date(new Date().toDateString())
        ? "Overdue":"Issued";
}

function renderDashboard() {
    let total=books.reduce((sum,b)=>sum+b.copies,0);
    let issued=transactions.filter(t=>!t.returned).length;

    document.getElementById("totalBooks").textContent=total;
    document.getElementById("availableBooks").textContent=total-issued;
    document.getElementById("issuedBooks").textContent=issued;
    document.getElementById("totalMembers").textContent=members.length;

    document.getElementById("recentTable").innerHTML=
        transactions.slice(-5).reverse().map(t=>{
            let b=books.find(x=>x.id===t.bookId);
            let m=members.find(x=>x.id===t.memberId);

            return `<tr>
                <td>${b?.title||"Deleted book"}</td>
                <td>${m?.name||"Unknown"}</td>
                <td>${t.issued}</td>
                <td>${t.due}</td>
                <td>${getStatus(t)}</td>
            </tr>`;
        }).join("") || "<tr><td colspan='5'>No transactions yet.</td></tr>";
}

function renderBooks() {
    let query=document.getElementById("searchBook").value.toLowerCase();

    let list=books.filter(b=>
        b.title.toLowerCase().includes(query) ||
        b.author.toLowerCase().includes(query)
    );

    document.getElementById("bookList").innerHTML=list.map(b=>`
        <div class="book-card">
            <div class="book-cover">📖</div>
            <h3>${b.title}</h3>
            <p>${b.author}</p>
            <p>Category: ${b.category}</p>
            <p>Available: ${getAvailable(b)} / ${b.copies}</p>
            <button onclick="editBook(${b.id})">Edit</button>
            <button onclick="deleteBook(${b.id})">Delete</button>
        </div>
    `).join("") || "<p>No books found.</p>";
}

function renderMembers() {
    document.getElementById("memberList").innerHTML=members.map(m=>`
        <div class="member-card">
            <h3>👤 ${m.name}</h3>
            <p>${m.email}</p>
            <button onclick="deleteMember(${m.id})">Remove Member</button>
        </div>
    `).join("");
}

function renderTransactions() {
    document.getElementById("transactionTable").innerHTML=
        transactions.map(t=>{
            let b=books.find(x=>x.id===t.bookId);
            let m=members.find(x=>x.id===t.memberId);

            return `<tr>
                <td>${b?.title||"Deleted book"}</td>
                <td>${m?.name||"Unknown"}</td>
                <td>${t.issued}</td>
                <td>${t.due}</td>
                <td>${getStatus(t)}</td>
                <td>${!t.returned?
                    `<button onclick="returnBook(${t.id})">Return</button>`:
                    "Completed"}
                </td>
            </tr>`;
        }).join("");
}

function renderAnalytics() {
    document.getElementById("overdueBooks").textContent=
        transactions.filter(t=>getStatus(t)==="Overdue").length;

    document.getElementById("totalTransactions").textContent=transactions.length;
}

function renderAll() {
    renderDashboard();
    renderBooks();
    renderMembers();
    renderTransactions();
    renderAnalytics();
}

let mode="";

function openForm(title,html,type) {
    mode=type;
    document.getElementById("modalTitle").textContent=title;
    document.getElementById("modalContent").innerHTML=html+
        `<button class="primary" onclick="submitForm()">Save Record</button>`;
    document.getElementById("modal").classList.add("show");
}

function closeModal() {
    document.getElementById("modal").classList.remove("show");
}

function openBookForm() {
    openForm("Add New Book",`
        <input id="fTitle" placeholder="Book Title" required>
        <input id="fAuthor" placeholder="Author Name" required>
        <input id="fCategory" placeholder="Category" required>
        <input id="fCopies" type="number" min="1" placeholder="Total Copies" required>
    `,"book");
}

function openMemberForm() {
    openForm("Register New Member",`
        <input id="fName" placeholder="Member Name" required>
        <input id="fEmail" type="email" placeholder="Email Address" required>
    `,"member");
}

function submitForm() {
    if(mode==="book") {
        let title=document.getElementById("fTitle").value.trim();
        let author=document.getElementById("fAuthor").value.trim();
        let category=document.getElementById("fCategory").value.trim();
        let copies=Number(document.getElementById("fCopies").value);

        if(!title||!author||!category||!Number.isInteger(copies)||copies<1) {
            notify("Please enter valid book details.");
            return;
        }

        books.push({id:Date.now(),title,author,category,copies});
        notify("Book added successfully!");
    }

    if(mode==="member") {
        let name=document.getElementById("fName").value.trim();
        let email=document.getElementById("fEmail").value.trim();

        if(!name||!email) {
            notify("Please fill all member details.");
            return;
        }

        if(members.some(m=>m.email.toLowerCase()===email.toLowerCase())) {
            notify("Member email already exists.");
            return;
        }

        members.push({id:Date.now(),name,email});
        notify("Member registered!");
    }

    closeModal();
    saveData();
}

function editBook(id) {
    let b=books.find(x=>x.id===id);
    let title=prompt("Book title:",b.title);
    if(title===null)return;
    let author=prompt("Author:",b.author);
    if(author===null)return;
    let copies=prompt("Total copies:",b.copies);
    if(copies===null)return;

    if(!title.trim()||!author.trim()||!Number.isInteger(Number(copies))||Number(copies)<getIssued(id)) {
        notify("Invalid details or copies below currently issued count.");
        return;
    }

    b.title=title.trim();
    b.author=author.trim();
    b.copies=Number(copies);
    saveData();
    notify("Book updated!");
}

function deleteBook(id) {
    if(getIssued(id)>0) {
        notify("Return issued copies before deleting.");
        return;
    }
    if(confirm("Delete this book?")) {
        books=books.filter(b=>b.id!==id);
        saveData();
        notify("Book deleted.");
    }
}

function deleteMember(id) {
    if(transactions.some(t=>t.memberId===id&&!t.returned)) {
        notify("Member has an active book issue.");
        return;
    }
    if(confirm("Remove this member?")) {
        members=members.filter(m=>m.id!==id);
        saveData();
        notify("Member removed.");
    }
}

function issueBook() {
    let available=books.filter(b=>getAvailable(b)>0);

    if(!available.length||!members.length) {
        notify("Add an available book and member first.");
        return;
    }

    let bookId=Number(prompt(
        "Enter Book ID:\n"+
        available.map(b=>`${b.id}: ${b.title}`).join("\n")
    ));

    if(!available.some(b=>b.id===bookId)) {
        notify("Invalid book ID.");
        return;
    }

    let memberId=Number(prompt(
        "Enter Member ID:\n"+
        members.map(m=>`${m.id}: ${m.name}`).join("\n")
    ));

    if(!members.some(m=>m.id===memberId)) {
        notify("Invalid member ID.");
        return;
    }

    let due=new Date();
    due.setDate(due.getDate()+14);

    transactions.push({
        id:Date.now(),
        bookId,
        memberId,
        issued:new Date().toISOString().slice(0,10),
        due:due.toISOString().slice(0,10),
        returned:""
    });

    saveData();
    notify("Book issued successfully!");
}

function returnBook(id) {
    let t=transactions.find(x=>x.id===id);
    t.returned=new Date().toISOString().slice(0,10);
    saveData();
    notify("Book returned successfully!");
}

function toggleTheme() {
    document.body.classList.toggle("dark");
    localStorage.setItem("libraxTheme",
        document.body.classList.contains("dark")?"dark":"light");
}

if(localStorage.getItem("libraxTheme")==="dark") {
    document.body.classList.add("dark");
}

function exportCSV() {
    let rows=[["Book","Member","Issue Date","Due Date","Return Date","Status"]];

    transactions.forEach(t=>{
        let b=books.find(x=>x.id===t.bookId);
        let m=members.find(x=>x.id===t.memberId);
        rows.push([
            b?.title||"",
            m?.name||"",
            t.issued,
            t.due,
            t.returned,
            getStatus(t)
        ]);
    });

    let csv=rows.map(r=>r.map(v=>
        `"${String(v).replace(/"/g,'""')}"`
    ).join(",")).join("\n");

    let blob=new Blob([csv],{type:"text/csv"});
    let link=document.createElement("a");
    link.href=URL.createObjectURL(blob);
    link.download="LIBRAX-Report.csv";
    link.click();
    URL.revokeObjectURL(link.href);
}

renderAll();

if(typeof Chart!=="undefined") {
    new Chart(document.getElementById("activityChart"),{
        type:"bar",
        data:{
            labels:["Jul","Aug","Sep","Oct","Nov","Dec"],
            datasets:[{
                label:"Book Issues",
                data:[5,8,6,12,10,transactions.length],
                backgroundColor:"#8068ed",
                borderRadius:7
            }]
        },
        options:{responsive:true}
    });
}
