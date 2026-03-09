import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getBills } from "@/services/billApi";

const BillHistoryPage = () => {
  const navigate = useNavigate();
  const [bills, setBills] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadBills = async () => {
    setIsLoading(true);
    try {
      const billList = await getBills();
      setBills(billList);
    } catch (error) {
      console.error(error);
      toast.error("Unable to fetch saved bills.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadBills();
  }, []);

  return (
    <Card className="card-rise border-primary/10 bg-white/90" data-testid="bill-history-page">
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <CardTitle className="font-manrope text-xl" data-testid="history-title">
          Saved Bills
        </CardTitle>
        <Button variant="outline" onClick={loadBills} data-testid="history-refresh-button">
          Refresh
        </Button>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <p data-testid="history-loading-state">Loading saved bills...</p>
        ) : bills.length === 0 ? (
          <p data-testid="history-empty-state">No bills saved yet.</p>
        ) : (
          <Table data-testid="history-table">
            <TableHeader>
              <TableRow>
                <TableHead>Challan No</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Total (Rs.)</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bills.map((bill) => (
                <TableRow key={bill.id} data-testid={`history-row-${bill.id}`}>
                  <TableCell data-testid={`history-challan-${bill.id}`}>{bill.challan_no}</TableCell>
                  <TableCell data-testid={`history-customer-${bill.id}`}>{bill.customer_name}</TableCell>
                  <TableCell data-testid={`history-date-${bill.id}`}>{bill.date}</TableCell>
                  <TableCell data-testid={`history-total-${bill.id}`}>{bill.total_amount}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      onClick={() => navigate("/", { state: { selectedBill: bill } })}
                      data-testid={`history-open-${bill.id}`}
                    >
                      Open
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
};

export default BillHistoryPage;