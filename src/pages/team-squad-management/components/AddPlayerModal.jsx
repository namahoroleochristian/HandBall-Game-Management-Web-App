import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const AddPlayerModal = ({ isOpen, onClose, onAdd, existingJerseyNumbers }) => {
  const [formData, setFormData] = useState({
    name: '',
    jerseyNumber: '',
    position: '',
    age: '',
    height: '',
    dominantHand: ''
  });

  const [errors, setErrors] = useState({});

  const positionOptions = [
    { value: 'Goalkeeper', label: 'Goalkeeper' },
    { value: 'Left Wing', label: 'Left Wing' },
    { value: 'Right Wing', label: 'Right Wing' },
    { value: 'Left Back', label: 'Left Back' },
    { value: 'Right Back', label: 'Right Back' },
    { value: 'Center Back', label: 'Center Back' },
    { value: 'Pivot', label: 'Pivot' }
  ];

  const handOptions = [
    { value: 'Right', label: 'Right' },
    { value: 'Left', label: 'Left' },
    { value: 'Both', label: 'Both' }
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = 'Player name is required';
    }

    if (!formData?.jerseyNumber) {
      newErrors.jerseyNumber = 'Jersey number is required';
    } else if (existingJerseyNumbers?.includes(parseInt(formData?.jerseyNumber))) {
      newErrors.jerseyNumber = 'Jersey number already in use';
    } else if (formData?.jerseyNumber < 1 || formData?.jerseyNumber > 99) {
      newErrors.jerseyNumber = 'Jersey number must be between 1 and 99';
    }

    if (!formData?.position) {
      newErrors.position = 'Position is required';
    }

    if (!formData?.age) {
      newErrors.age = 'Age is required';
    } else if (formData?.age < 16 || formData?.age > 50) {
      newErrors.age = 'Age must be between 16 and 50';
    }

    if (!formData?.height) {
      newErrors.height = 'Height is required';
    } else if (formData?.height < 150 || formData?.height > 220) {
      newErrors.height = 'Height must be between 150 and 220 cm';
    }

    if (!formData?.dominantHand) {
      newErrors.dominantHand = 'Dominant hand is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onAdd(formData);
      setFormData({
        name: '',
        jerseyNumber: '',
        position: '',
        age: '',
        height: '',
        dominantHand: ''
      });
      setErrors({});
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1020] flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-card rounded-lg shadow-elevation-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto scrollbar-custom">
        <div className="sticky top-0 bg-card border-b border-border p-4 md:p-6 flex items-center justify-between">
          <h2 className="text-xl md:text-2xl font-bold text-foreground">Add New Player</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-md hover:bg-muted transition-smooth"
            aria-label="Close modal"
          >
            <Icon name="X" size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 md:p-6">
          <div className="space-y-4 md:space-y-6">
            <Input
              label="Player Name"
              type="text"
              placeholder="Enter full name"
              value={formData?.name}
              onChange={(e) => setFormData({ ...formData, name: e?.target?.value })}
              error={errors?.name}
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <Input
                label="Jersey Number"
                type="number"
                placeholder="1-99"
                value={formData?.jerseyNumber}
                onChange={(e) => setFormData({ ...formData, jerseyNumber: e?.target?.value })}
                error={errors?.jerseyNumber}
                min="1"
                max="99"
                required
              />

              <Select
                label="Position"
                placeholder="Select position"
                options={positionOptions}
                value={formData?.position}
                onChange={(value) => setFormData({ ...formData, position: value })}
                error={errors?.position}
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              <Input
                label="Age"
                type="number"
                placeholder="16-50"
                value={formData?.age}
                onChange={(e) => setFormData({ ...formData, age: e?.target?.value })}
                error={errors?.age}
                min="16"
                max="50"
                required
              />

              <Input
                label="Height (cm)"
                type="number"
                placeholder="150-220"
                value={formData?.height}
                onChange={(e) => setFormData({ ...formData, height: e?.target?.value })}
                error={errors?.height}
                min="150"
                max="220"
                required
              />

              <Select
                label="Dominant Hand"
                placeholder="Select hand"
                options={handOptions}
                value={formData?.dominantHand}
                onChange={(value) => setFormData({ ...formData, dominantHand: value })}
                error={errors?.dominantHand}
                required
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6 md:mt-8">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              fullWidth
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
              iconName="Plus"
              iconPosition="left"
              fullWidth
            >
              Add Player
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPlayerModal;