
import { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import { eliminarProducto } from "./ProductoServicio";

export default function EliminarProducto() {

  const [productoId, setProductoId] = useState("");
  const [mensaje, setMensaje] = useState(null);


  async function eliminar() {

    try {
      await eliminarProducto(productoId);
      setMensaje({ tipo: "success", texto: "Registro eliminado con éxito" });
    } catch (e) {
      setMensaje({ tipo: "danger", texto: e.message });
    }

  }

  return (
    <Container className="py-4">



      <div className="border rounded p-3 bg-body">

        <Row>
          <Col md={11}>
            <Form.Group controlId="nombre">

              <Form.Control
                type="text"
                placeholder="Id del producto"
                value={productoId}
                onChange={(e) => setProductoId(e.target.value)}
              />
            </Form.Group>
          </Col>

          <Col md={1}>
            <Button variant="danger" onClick={eliminar} >Eliminar</Button>
          </Col>


        </Row>

      </div>



      {mensaje && (
        <Row>
          <Col md={12}>
            <Alert
              variant={mensaje.tipo}
              onClose={() => setMensaje(null)}
              dismissible
              className="py-2"
            >
              {mensaje.texto}
            </Alert>
          </Col>
        </Row>
      )}

    </Container>
  );
}
