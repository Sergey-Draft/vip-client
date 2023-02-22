<?php
  if (
    isset($_POST['email']) &&
    isset($_POST['phone']) &&
    isset($_POST['message']) &&
    isset($_POST['tick']) &&
    ((int) ($_POST['tick']) > 1600000000) 
  ) {
      $data = json_encode(array(
        "email" => $_POST['email'],
        "phone"  => $_POST['phone'],
        "message" => $_POST['message'],
        "time"    => time()
      ));
      mail("info@tachyon-analytics.com","tachyon robot","New message\n"+$data);
      $fd = fopen("log/messages.json","a");
      fwrite($fd,$data."\n");
      fclose($fd);
  }
?>
<script>
    alert("THANK YOUR FOR YOUR MESSAGE!")
    window.location.href="/";
</script>