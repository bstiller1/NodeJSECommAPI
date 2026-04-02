<?php
$conn = new mysqli("localhost", "root", "", "ecomm_db");

// fetch cart data updated by node
$sql = "SELECT c.quantity, p.name, p.price FROM cart c
JOIN products p ON c.product_id = p.id WHERE c.user_id = 1";
$result = $conn->query($sql);

if ($result->num_rows > 0) {
    echo "<h3>Order Summary</h3>";
    while($row = $result->fetch_assoc()) {
        echo "Item: " .$row['name'] . " | Qty: " . $row['quantity'] . "<br />";
    }
}
?>