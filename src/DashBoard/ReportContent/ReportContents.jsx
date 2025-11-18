import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const ReportedContents = () => {
  const [reportedProducts, setReportedProducts] = useState([]);

  // Fetch all reported products
  useEffect(() => {
    fetch("http://localhost:5000/reported-products")
      .then((res) => res.json())
      .then((data) => {
        setReportedProducts(data);
      })
      .catch((err) => console.error(err));
  }, []);

  // Delete product
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This product will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:5000/products/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.success) {
              setReportedProducts((prev) =>
                prev.filter((p) => p._id !== id)
              );

              Swal.fire("Deleted!", "Product has been removed.", "success");
            }
          });
      }
    });
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-primary">
        Reported Contents
      </h2>

      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead>
            <tr className="text-lg">
              <th>#</th>
              <th>Product Name</th>
              <th>View Details</th>
              <th>Delete</th>
            </tr>
          </thead>

          <tbody>
            {reportedProducts.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-500">
                  No Reported Products Found
                </td>
              </tr>
            )}

            {reportedProducts.map((product, index) => (
              <tr key={product._id}>
                <td>{index + 1}</td>
                <td className="font-semibold">{product.name}</td>

                <td>
                  <Link to={`/dashboard/product-details/${product._id}`}>
                    <button className="btn btn-info btn-sm text-white">
                      View Details
                    </button>
                  </Link>
                </td>

                <td>
                  <button
                    onClick={() => handleDelete(product._id)}
                    className="btn btn-error btn-sm text-white"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default ReportedContents;
