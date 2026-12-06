import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import "./Dialog.css";
import { useState } from "react";

type AddEntryDialogProps = {
  onClose: () => void;
  onSave?: () => void | Promise<void>;
};

const addEntrySchema = yup.object({
  amount: yup
    .number()
    .typeError("Enter a valid amount")
    .moreThan(0, "Amount must be greater than zero")
    .required("Amount is required"),
  description: yup.string().trim().required("Description is required"),
  date: yup
    .string()
    .required("Choose a date")
    .matches(/^\d{4}-\d{2}-\d{2}$/, "Choose a valid date"),
  type: yup
    .mixed<"Found" | "Lost">()
    .oneOf(["Found", "Lost"], "Choose entry type")
    .required("Choose entry type"),
  category: yup.number().nullable(),
});

type AddEntryFormData = yup.InferType<typeof addEntrySchema>;

const categories = [
  "Electronics",
  "Keys & Wallets",
  "Pets",
  "Documents",
  "Bags",
];

function getTodayDateValue() {
  const today = new Date();
  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60_000,
  );

  return localToday.toISOString().slice(0, 10);
}

function FoundItemDialog({ onClose, onSave }: AddEntryDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors },
  } = useForm<AddEntryFormData>({
    resolver: yupResolver(addEntrySchema),
    defaultValues: {
      date: getTodayDateValue(),
      type: "Found",
      category: 0,
    },
  });
  const selectedType = useWatch({ control, name: "type" });
  const selectedCategory = useWatch({ control, name: "category" });

  const onSubmit = async (data: AddEntryFormData) => {
    try {
      await axios.post(
        "http://localhost:5277/addEntry",
        {
          description: data.description,
          amount: data.amount,
          date: data.date,
          type: data.type === "Found" ? 1 : 0,
          categoryId: data.category ?? null,
        },
        { withCredentials: true },
      );
      reset();
      await onSave?.();
      onClose();
    } catch (err) {
      console.error("Error sending message:", err.message);
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="report-item-dialog"
        overlayClassName="report-dialog-overlay"
        showCloseButton={false}
        aria-describedby="report-item-description"
      >
        <DialogHeader className="report-dialog-header">
          <div>
            <DialogTitle>Report a Lost or Found Item</DialogTitle>
            <DialogDescription id="report-item-description">
              Share a few details to help reunite an item with its owner.
            </DialogDescription>
          </div>
          <button
            type="button"
            className="icon-close"
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>
        </DialogHeader>

        <form className="report-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-row">
            <span className="form-label" id="report-type-label">
              Report Type
            </span>
            <div
              className={`type-toggle ${selectedType === "Found" ? "type-income" : "type-expense"}`}
              role="group"
              aria-labelledby="report-type-label"
            >
              <span className="type-slider" aria-hidden="true" />
              <button
                type="button"
                className={`type-btn ${selectedType === "Found" ? "active-found" : ""}`}
                aria-pressed={selectedType === "Found"}
                onClick={() =>
                  setValue("type", "Found", { shouldValidate: true })
                }
              >
                Found
              </button>
              <button
                type="button"
                className={`type-btn ${selectedType === "Lost" ? "active-lost" : ""}`}
                aria-pressed={selectedType === "Lost"}
                onClick={() =>
                  setValue("type", "Lost", { shouldValidate: true })
                }
              >
                Lost
              </button>
            </div>
          </div>

          <div className="form-row">
            <label htmlFor="itemTitle">Item Title *</label>
            <input
              type="text"
              id="itemTitle"
              name="title"
              required
              placeholder="e.g. Black Bellroy Leather Wallet"
            />
          </div>

          <div className="form-grid-2">
            <div className="form-row">
              <label htmlFor="itemCategory">Category *</label>
              <select
                id="itemCategory"
                name="category"
                required
                defaultValue=""
              >
                <option value="" disabled>
                  Select a category
                </option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "Documents" ? "Documents & IDs" : category}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-row">
              <label htmlFor="itemLocation">Location / Area *</label>
              <input
                type="text"
                id="itemLocation"
                name="location"
                required
                placeholder="e.g. Central Station, Platform 4"
              />
            </div>
          </div>

          <div className="form-row">
            <label htmlFor="itemDescription">Description *</label>
            <textarea
              id="itemDescription"
              name="description"
              rows={3}
              required
              placeholder="Include color, brand, approximate time, and distinguishing marks..."
            />
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-outline" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Publish Report
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default FoundItemDialog;
