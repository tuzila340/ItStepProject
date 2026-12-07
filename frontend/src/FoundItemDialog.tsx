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

type AddEntryDialogProps = {
  onClose: () => void;
  onSave?: () => void | Promise<void>;
  initialType?: "Found" | "Lost";
};

const apiUrl = import.meta.env.VITE_API_URL ?? "http://localhost:5288";

const addEntrySchema = yup.object({
  title: yup.string().trim().required("Title is required"),
  description: yup.string().trim(),
  location: yup.string().trim().required("Location is required"),
  type: yup
    .mixed<"Found" | "Lost">()
    .oneOf(["Found", "Lost"], "Choose entry type")
    .required("Choose entry type"),
  category: yup.string().trim().required("Choose a category"),
  imageUrl: yup.string().trim().url("Image URL must be a valid URL").nullable(),
});

type AddEntryFormData = yup.InferType<typeof addEntrySchema>;

const categories = [
  "Electronics",
  "Keys & Wallets",
  "Pets",
  "Documents",
  "Bags",
];

function FoundItemDialog({
  onClose,
  onSave,
  initialType = "Found",
}: AddEntryDialogProps) {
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
      type: initialType,
      category: "",
    },
  });
  const selectedType = useWatch({ control, name: "type" });

  const onSubmit = async (data: AddEntryFormData) => {
    try {
      await axios.post(
        `${apiUrl}/addItem`,
        {
          name: data.title,
          description: data.description,
          itemCategory: data.category,
          itemType: data.type,
          itemLocation: data.location,
          imageUrl: data.imageUrl || null,
        },
        { withCredentials: true },
      );
      reset();
      await onSave?.();
      onClose();
    } catch (err: unknown) {
      console.error("Error saving item:", err);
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
              {...register("title")}
              placeholder="e.g. Black Bellroy Leather Wallet"
            />
            {errors.title && (
              <span className="form-error">{errors.title.message}</span>
            )}
          </div>

          <div className="form-row">
            <label htmlFor="itemTitle">Image URL</label>
            <input
              type="text"
              id="itemImageUrl"
              {...register("imageUrl")}
              placeholder="e.g. https://example.com/image.jpg"
            />
            {errors.imageUrl && (
              <span className="form-error">{errors.imageUrl.message}</span>
            )}
          </div>

          <div className="form-grid-2">
            <div className="form-row">
              <label htmlFor="itemCategory">Category *</label>
              <select id="itemCategory" {...register("category")}>
                <option value="" disabled>
                  Select a category
                </option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "Documents" ? "Documents & IDs" : category}
                  </option>
                ))}
              </select>
              {errors.category && (
                <span className="form-error">{errors.category.message}</span>
              )}
            </div>
            <div className="form-row">
              <label htmlFor="itemLocation">Location / Area *</label>
              <input
                type="text"
                id="itemLocation"
                {...register("location")}
                placeholder="e.g. Central Station, Platform 4"
              />
              {errors.location && (
                <span className="form-error">{errors.location.message}</span>
              )}
            </div>
          </div>

          <div className="form-row">
            <label htmlFor="itemDescription">Description *</label>
            <textarea
              id="itemDescription"
              rows={3}
              {...register("description")}
              placeholder="Include color, brand, approximate time, and distinguishing marks..."
            />
            {errors.description && (
              <span className="form-error">{errors.description.message}</span>
            )}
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
