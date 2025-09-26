
import { Container, Row, Col, Form, Button, Alert, Table, Spinner } from "react-bootstrap";
import { listarProductos } from "./ProductoServicio";
import { useEffect, useState } from "react";

export default function ListarProducto() {

  const [productos, setProductos] = useState([]);

  const [mensaje, setMensaje] = useState(null);

  const [cargando, setCargando] = useState(false);

  async function listar() {
    try {
      setCargando(true);
      const data = await listarProductos();
      setProductos(data);
      setCargando(false);
      //console.log(data);
    } catch (e) {
      setMensaje({ tipo: "danger", texto: e?.message });
    }

  }

  useEffect(() => {
    //Este código se ejecuta al cargar el componente o al abrir el componente
    listar();
  }, []);

  return (
    <Container className="py-4">
      <div>Listar productos</div>

      {/* Bloque de alertas (éxito o error). Dismissible para UX amigable. */}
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

      {cargando && <Spinner></Spinner>}

      {!cargando &&
        <Table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Disponinble</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map((producto, index) => (
              <tr key={index}>
                <td>{index + 1} </td>
                <td>{producto.nombre}</td>
                <td>{producto.precio}</td>
                <td>{producto.disponible ? "Sí" : "No"}</td>
                <td>
                  <Button size="sm">Modificar</Button>
                  <Button size="sm" variant="danger">Eliminar</Button>
                </td>
              </tr>
            ))}

          </tbody>

        </Table>
      }
    </Container>
  );
}
