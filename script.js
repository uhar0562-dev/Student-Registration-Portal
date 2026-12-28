
$(document).ready(function () {

    $("#registrationForm").submit(function (event) {
        event.preventDefault();

        let fullname = $("#fullname").val().trim();
        let email = $("#email").val().trim();
        let phone = $("#phone").val().trim();
        let dob = $("#dob").val();
        let gender = $("#gender").val();
        let course = $("#course").val();
        let address = $("#address").val().trim();

        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Please enter a valid 10-digit phone number.");
            return;
        }

        $("#result").html(`
            <div class="result-box">
                <h3>Registration Successful!</h3>
                <p><strong>Full Name:</strong> ${$("<div>").text(fullname).html()}</p>
                <p><strong>Email:</strong> ${$("<div>").text(email).html()}</p>
                <p><strong>Phone:</strong> ${$("<div>").text(phone).html()}</p>
                <p><strong>Date of Birth:</strong> ${$("<div>").text(dob).html()}</p>
                <p><strong>Gender:</strong> ${$("<div>").text(gender).html()}</p>
                <p><strong>Course:</strong> ${$("<div>").text(course).html()}</p>
                <p><strong>Address:</strong> ${$("<div>").text(address).html()}</p>
            </div>
        `);
    });

});
