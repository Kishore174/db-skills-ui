import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  TablePagination,
  Modal,
  TextField,
} from "@mui/material";
import { BiEdit, BiTrash, BiShow } from "react-icons/bi";

// Import your API
// import { getAllBranches, createBranch, deleteBranch, updateBranch } from "../Api/branches";

const Branches = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [loading, setLoading] = useState(true);

  // Form modal
  const [open, setOpen] = useState(false);
  const [location, setLocation] = useState("");
  const [state, setState] = useState("");

  useEffect(() => {
    const fetchBranches = async () => {
      try {
        // const response = await getAllBranches();
        const response = []; // temporary dummy
        if (Array.isArray(response)) setData(response);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBranches();
  }, []);

  const paginated = data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

const handleSubmit = async () => {
  const payload = {
    id: Date.now(), // temporary unique ID
    location,
    state,
  };

  try {
    // 1. If API available:
    // await createBranch(payload);
    // const refreshed = await getAllBranches();
    // setData(refreshed);

    // 2. If no API, update locally:
    setData((prev) => [...prev, payload]);

    // Close modal + Reset
    setOpen(false);
    setLocation("");
    setState("");
  } catch (error) {
    console.error("Error creating branch:", error);
  }
};


  return (
    <Box>
      {/* Top bar */}
      <Box display="flex" justifyContent="space-between" alignItems="center" my={2}>
        <Typography variant="h5" fontWeight="bold">
          Branches
        </Typography>

        <Button variant="contained" color="primary" onClick={() => setOpen(true)}>
          Create Branch
        </Button>
      </Box>

      {/* Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Location</TableCell>
              <TableCell>State</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginated.length ? (
              paginated.map((row, index) => (
                <TableRow key={row.id || index}>
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.location}</TableCell>
                  <TableCell>{row.state}</TableCell>

                  <TableCell className="flex ">
                    <BiShow
                      size= {22}
                      color="blue"
                      style={{ cursor: "pointer", marginRight: "10px" }}
                    />
                    <BiEdit
                      size={22}
                      color="green"
                      style={{ cursor: "pointer", marginRight: "10px" }}
                    />
                    <BiTrash size={22} color="red" style={{ cursor: "pointer" }} />
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  {loading ? "Loading..." : "No branches found"}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>

        <TablePagination
          component="div"
          count={data.length}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10, 25]}
        />
      </TableContainer>

      {/* Create Branch Modal */}
      <Modal open={open} onClose={() => setOpen(false)}>
        <Box
          sx={{
            width: 400,
            bgcolor: "white",
            p: 3,
            borderRadius: 2,
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          <Typography variant="h6" mb={2}>
            Create Branch
          </Typography>

          <TextField
            fullWidth
            label="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="State"
            value={state}
            onChange={(e) => setState(e.target.value)}
            sx={{ mb: 2 }}
          />

          <Button fullWidth variant="contained" onClick={handleSubmit}>
            Submit
          </Button>
        </Box>
      </Modal>
    </Box>
  );
};

export default Branches;
