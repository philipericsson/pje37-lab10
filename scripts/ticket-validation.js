$("#ticketForm").submit(function() {
  let formValid = true;

  if( $("#userName").prop("validity").valid ) {
    $("#userNameFeedback").addClass("hidden");
  }
  else {
    $("#userNameFeedback").removeClass("hidden");
    formValid = false;
  }

  if( $("#userEmail").prop("validity").valid ) {
    $("#emailFeedback").addClass("hidden");
  }
  else {
    $("#emailFeedback").removeClass("hidden");
    formValid = false;
  }

  if( $("#numTickets").prop("validity").valid ) {
    $("#ticketsFeedback").addClass("hidden");
  }
  else {
    $("#ticketsFeedback").removeClass("hidden");
    formValid = false;
  }

  return formValid;
});
