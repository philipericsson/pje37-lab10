$("#ticketForm").submit(function() {
  let formValid = true;

  // name
  if( $("#userName").prop("validity").valid ) {
    $("#userNameFeedback").addClass("hidden");
  } else {
    $("#userNameFeedback").removeClass("hidden");

    formValid = false;
  }

  // email
  if( $("#userEmail").prop("validity").valid ) {
    $("#emailFeedback").addClass("hidden");
  } else {
    $("#emailFeedback").removeClass("hidden");

    formValid = false;
  }

  // tickets
  if( $("#numTickets").prop("validity").valid ) {
    $("#ticketsFeedback").addClass("hidden");
  } else {
    $("#ticketsFeedback").removeClass("hidden");

    formValid = false;
  }

  return formValid;
});
