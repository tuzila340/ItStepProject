import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { X } from "lucide-react";
import "./Dialog.css";

export type ItemDetails = {
  id: number;
  name: string;
  description: string;
  itemCategory: string;
  itemType: string;
  itemLocation: string;
  authorName: string;
};

type ItemDetailsDialogProps = {
  item: ItemDetails;
  onClose: () => void;
};

function ItemDetailsDialog({ item, onClose }: ItemDetailsDialogProps) {
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="item-details-dialog"
        overlayClassName="item-details-overlay"
        showCloseButton={false}
        aria-describedby="item-details-description"
      >
        <DialogHeader className="item-details-header">
          <div className="item-details-heading">
            <span className={`badge ${item.itemType === "Lost" ? "badge-lost" : "badge-found"}`}>
              {item.itemType}
            </span>
            <DialogTitle className="item-details-title">{item.name}</DialogTitle>
            <DialogDescription id="item-details-description" className="item-details-subtitle">
              {item.itemCategory === "Documents" ? "Documents & IDs" : item.itemCategory}
            </DialogDescription>
          </div>
          <button type="button" className="item-details-close" onClick={onClose} aria-label="Close details">
            <X size={20} />
          </button>
        </DialogHeader>

        <dl className="item-details-list">
          <div className="item-details-row">
            <dt>Location</dt>
            <dd>{item.itemLocation}</dd>
          </div>
          <div className="item-details-row item-details-description">
            <dt>Description</dt>
            <dd>{item.description}</dd>
          </div>
          <div className="item-details-row">
            <dt>Posted by</dt>
            <dd>{item.authorName}</dd>
          </div>
        </dl>
        <div className="item-details-footer">
          <button type="button" className="btn btn-primary" onClick={onClose}>Close</button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ItemDetailsDialog;
