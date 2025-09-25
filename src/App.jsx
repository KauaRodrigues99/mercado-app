import { useState } from "react";
import { products } from "./products";
import { Button, TextField, Card, CardContent } from "@mui/material";

function App() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState({});

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const updateQuantity = (product, delta) => {
    setCart((prev) => {
      const newCart = { ...prev };
      const newQty = (newCart[product.id]?.qty || 0) + delta;
      if (newQty <= 0) {
        delete newCart[product.id];
      } else {
        newCart[product.id] = { ...product, qty: newQty };
      }
      return newCart;
    });
  };

  const total = Object.values(cart).reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1>🛒 Mercado Online</h1>

      <TextField
        label="Buscar produto..."
        variant="outlined"
        fullWidth
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "20px" }}
      />

      <div style={{ display: "grid", gap: "10px" }}>
        {filteredProducts.map((product) => (
          <Card key={product.id}>
            <CardContent
              style={{ display: "flex", justifyContent: "space-between" }}
            >
              <div>
                <strong>{product.name}</strong> - R$ {product.price.toFixed(2)}
              </div>
              <div>
                <Button
                  variant="outlined"
                  onClick={() => updateQuantity(product, -1)}
                >
                  -
                </Button>
                <span style={{ margin: "0 10px" }}>
                  {cart[product.id]?.qty || 0}
                </span>
                <Button
                  variant="outlined"
                  onClick={() => updateQuantity(product, 1)}
                >
                  +
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div style={{ marginTop: "30px" }}>
        <h2>🛍️ Carrinho</h2>
        {Object.values(cart).length === 0 ? (
          <p>Nenhum produto adicionado.</p>
        ) : (
          <ul>
            {Object.values(cart).map((item) => (
              <li key={item.id}>
                {item.name} x {item.qty} = R${" "}
                {(item.price * item.qty).toFixed(2)}
              </li>
            ))}
          </ul>
        )}
        <h3>Total: R$ {total.toFixed(2)}</h3>

        <Button
          variant="contained"
          color="primary"
          disabled={Object.values(cart).length === 0}
          onClick={() =>
            alert(
              "Compra confirmada!\n\n" +
                Object.values(cart)
                  .map(
                    (item) =>
                      `${item.name} x ${item.qty} = R$${(
                        item.price * item.qty
                      ).toFixed(2)}`
                  )
                  .join("\n") +
                `\n\nTotal: R$ ${total.toFixed(2)}`
            )
          }
        >
          Confirmar Compra
        </Button>
      </div>
    </div>
  );
}

export default App;
