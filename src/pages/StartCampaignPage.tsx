import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Check } from 'lucide-react';
import { PROJECT_CATEGORIES } from '../data/seedProjects';
import { COVER_COLOR_OPTIONS } from '../types/himmat';
import type { ProjectCategory } from '../types/himmat';
import { useHimmat } from '../context/HimmatContext';

type CampaignField = 'title' | 'category' | 'goal' | 'days' | 'university' | 'description';
type CampaignErrors = Partial<Record<CampaignField, string>>;

const MIN_TITLE = 8;
const MIN_GOAL = 10000;
const MIN_DAYS = 7;
const MAX_DAYS = 60;
const MIN_DESCRIPTION = 50;

export function StartCampaignPage() {
  const { user, createCampaign } = useHimmat();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProjectCategory | ''>('');
  const [goalInput, setGoalInput] = useState('');
  const [daysInput, setDaysInput] = useState('30');
  const [university, setUniversity] = useState(user?.university ?? '');
  const [description, setDescription] = useState('');
  const [coverColor, setCoverColor] = useState(COVER_COLOR_OPTIONS[0].hex);
  const [errors, setErrors] = useState<CampaignErrors>({});

  const titleRef = useRef<HTMLInputElement>(null);
  const categoryRef = useRef<HTMLSelectElement>(null);
  const goalRef = useRef<HTMLInputElement>(null);
  const daysRef = useRef<HTMLInputElement>(null);
  const universityRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);

  const descLength = description.trim().length;

  function clearFieldError(field: CampaignField) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function validateStep1(): boolean {
    const nextErrors: CampaignErrors = {};
    const trimmedTitle = title.trim();
    const trimmedUni = university.trim();

    if (!trimmedTitle) {
      nextErrors.title = 'Enter a title';
    } else if (trimmedTitle.length < MIN_TITLE) {
      nextErrors.title = `At least ${MIN_TITLE} characters`;
    }

    if (!category) {
      nextErrors.category = 'Choose a category';
    }

    if (!trimmedUni) {
      nextErrors.university = 'Enter your university';
    } else if (trimmedUni.length < 2) {
      nextErrors.university = 'At least 2 characters';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.title) titleRef.current?.focus();
      else if (nextErrors.category) categoryRef.current?.focus();
      else if (nextErrors.university) universityRef.current?.focus();
      return false;
    }

    return true;
  }

  function validateStep2(): boolean {
    const nextErrors: CampaignErrors = {};
    const cleanedGoal = goalInput.replace(/,/g, '').trim();
    const goalNum = Number(cleanedGoal);
    const cleanedDays = daysInput.trim();
    const daysNum = Number(cleanedDays);

    if (!cleanedGoal) {
      nextErrors.goal = 'Enter a goal';
    } else if (!Number.isFinite(goalNum) || goalNum <= 0) {
      nextErrors.goal = 'Enter a valid number';
    } else if (goalNum < MIN_GOAL) {
      nextErrors.goal = `Minimum Rs ${MIN_GOAL.toLocaleString('en-PK')}`;
    }

    if (!cleanedDays) {
      nextErrors.days = 'Enter days';
    } else if (!Number.isInteger(daysNum) || daysNum < MIN_DAYS || daysNum > MAX_DAYS) {
      nextErrors.days = `Use ${MIN_DAYS} to ${MAX_DAYS} days`;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      if (nextErrors.goal) goalRef.current?.focus();
      else if (nextErrors.days) daysRef.current?.focus();
      return false;
    }

    return true;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (step === 1) {
      if (validateStep1()) setStep(2);
      return;
    }

    if (step === 2) {
      if (validateStep2()) setStep(3);
      return;
    }

    const trimmedDesc = description.trim();
    if (!trimmedDesc) {
      setErrors({ description: 'Enter a description' });
      descriptionRef.current?.focus();
      return;
    }
    if (trimmedDesc.length < MIN_DESCRIPTION) {
      setErrors({ description: `Add ${MIN_DESCRIPTION - trimmedDesc.length} more characters` });
      descriptionRef.current?.focus();
      return;
    }

    const created = createCampaign({
      title: title.trim(),
      category: category as ProjectCategory,
      goalPkr: Number(goalInput.replace(/,/g, '').trim()),
      daysLeft: Number(daysInput.trim()),
      university: university.trim(),
      description: trimmedDesc,
      coverColor,
    });

    navigate('/dashboard', {
      state: { publishedTitle: created.title, publishedId: created.id },
    });
  }

  return (
    <div className="px-4 py-6 space-y-6 text-left">
      <div className="space-y-2" aria-live="polite">
        <p className="text-[12px] font-medium text-[#6B7280] tabular-nums">
          Step {step} of 3
        </p>
        <div className="h-1.5 w-full rounded-[4px] bg-[#E5E7EB] overflow-hidden">
          <div
            className="h-full bg-[#0B6B4F] transition-all duration-150"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white rounded-xl border border-[#E5E7EB] p-4 space-y-5"
      >
        {step === 1 && (
          <>
            <div className="space-y-2">
              <label
                htmlFor="campaign-title"
                className="block text-[14px] font-medium text-[#111827]"
              >
                Title
              </label>
              <input
                ref={titleRef}
                id="campaign-title"
                type="text"
                value={title}
                onChange={(event) => {
                  setTitle(event.target.value);
                  clearFieldError('title');
                }}
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? 'campaign-title-error' : undefined}
                placeholder="Solar soil sensor"
                className={`field-input ${errors.title ? '!border-[#B42318] !bg-[#FEF3F2]/60' : ''}`}
              />
              {errors.title && (
                <p
                  id="campaign-title-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
                >
                  <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errors.title}</span>
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="campaign-category"
                className="block text-[14px] font-medium text-[#111827]"
              >
                Category
              </label>
              <select
                ref={categoryRef}
                id="campaign-category"
                value={category}
                onChange={(event) => {
                  setCategory(event.target.value as ProjectCategory | '');
                  clearFieldError('category');
                }}
                aria-invalid={Boolean(errors.category)}
                aria-describedby={errors.category ? 'campaign-category-error' : undefined}
                className={`field-input cursor-pointer ${
                  errors.category ? '!border-[#B42318] !bg-[#FEF3F2]/60' : ''
                }`}
              >
                <option value="">Select category</option>
                {PROJECT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p
                  id="campaign-category-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
                >
                  <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errors.category}</span>
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="campaign-university"
                className="block text-[14px] font-medium text-[#111827]"
              >
                University
              </label>
              <input
                ref={universityRef}
                id="campaign-university"
                type="text"
                value={university}
                onChange={(event) => {
                  setUniversity(event.target.value);
                  clearFieldError('university');
                }}
                aria-invalid={Boolean(errors.university)}
                aria-describedby={errors.university ? 'campaign-uni-error' : undefined}
                placeholder="NUST, Islamabad"
                className={`field-input ${errors.university ? '!border-[#B42318] !bg-[#FEF3F2]/60' : ''}`}
              />
              {errors.university && (
                <p
                  id="campaign-uni-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
                >
                  <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errors.university}</span>
                </p>
              )}
            </div>

            <button type="submit" className="btn-primary w-full">
              Next
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <div className="space-y-2">
              <label
                htmlFor="campaign-goal"
                className="block text-[14px] font-medium text-[#111827]"
              >
                Goal (PKR)
              </label>
              <div className="relative flex items-center">
                <span
                  aria-hidden="true"
                  className="absolute left-3.5 text-[14px] font-medium text-[#6B7280]"
                >
                  Rs
                </span>
                <input
                  ref={goalRef}
                  id="campaign-goal"
                  type="text"
                  inputMode="numeric"
                  value={goalInput}
                  onChange={(event) => {
                    setGoalInput(event.target.value);
                    clearFieldError('goal');
                  }}
                  aria-invalid={Boolean(errors.goal)}
                  aria-describedby={errors.goal ? 'campaign-goal-error' : undefined}
                  placeholder="50000"
                  className={`field-input pl-10 tabular-nums ${
                    errors.goal ? '!border-[#B42318] !bg-[#FEF3F2]/60' : ''
                  }`}
                />
              </div>
              {errors.goal && (
                <p
                  id="campaign-goal-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
                >
                  <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errors.goal}</span>
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="campaign-days"
                className="block text-[14px] font-medium text-[#111827]"
              >
                Days
              </label>
              <input
                ref={daysRef}
                id="campaign-days"
                type="number"
                min={MIN_DAYS}
                max={MAX_DAYS}
                value={daysInput}
                onChange={(event) => {
                  setDaysInput(event.target.value);
                  clearFieldError('days');
                }}
                aria-invalid={Boolean(errors.days)}
                aria-describedby={errors.days ? 'campaign-days-error' : undefined}
                className={`field-input tabular-nums ${
                  errors.days ? '!border-[#B42318] !bg-[#FEF3F2]/60' : ''
                }`}
              />
              {errors.days && (
                <p
                  id="campaign-days-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
                >
                  <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errors.days}</span>
                </p>
              )}
            </div>

            <div className="flex flex-col items-center gap-2">
              <button type="submit" className="btn-primary w-full">
                Next
              </button>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center justify-center min-h-[44px] px-2 text-[14px] font-medium text-[#0B6B4F] hover:text-[#08523D] underline underline-offset-4 cursor-pointer"
              >
                Back
              </button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className="space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor="campaign-description"
                  className="block text-[14px] font-medium text-[#111827]"
                >
                  Description
                </label>
                <span
                  aria-live="polite"
                  className={`text-[12px] tabular-nums ${
                    descLength >= MIN_DESCRIPTION ? 'text-[#0B6B4F] font-semibold' : 'text-[#6B7280]'
                  }`}
                >
                  {descLength}/{MIN_DESCRIPTION}
                </span>
              </div>
              <textarea
                ref={descriptionRef}
                id="campaign-description"
                rows={4}
                value={description}
                onChange={(event) => {
                  setDescription(event.target.value);
                  clearFieldError('description');
                }}
                aria-invalid={Boolean(errors.description)}
                aria-describedby={errors.description ? 'campaign-desc-error' : undefined}
                className={`w-full px-3 py-2.5 rounded-[10px] border border-[#E5E7EB] bg-white text-[14px] leading-[1.5] text-[#111827] resize-y ${
                  errors.description ? '!border-[#B42318] !bg-[#FEF3F2]/60' : ''
                }`}
              />
              {errors.description && (
                <p
                  id="campaign-desc-error"
                  role="alert"
                  className="flex items-start gap-1.5 text-[12px] font-medium text-[#B42318]"
                >
                  <AlertCircle size={15} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{errors.description}</span>
                </p>
              )}
            </div>

            <fieldset className="space-y-2 border-0 p-0 m-0">
              <legend className="text-[14px] font-medium text-[#111827] mb-2">
                Color
              </legend>
              <div className="flex flex-wrap items-center gap-2">
                {COVER_COLOR_OPTIONS.map((swatch) => {
                  const active = coverColor === swatch.hex;
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => setCoverColor(swatch.hex)}
                      aria-pressed={active}
                      aria-label={`Choose ${swatch.name}`}
                      className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg border cursor-pointer transition-colors ${
                        active ? 'border-[#0B6B4F] ring-2 ring-[#0B6B4F] ring-offset-1' : 'border-[#E5E7EB]'
                      }`}
                      style={{ backgroundColor: swatch.hex, color: swatch.textHex }}
                    >
                      {active && <Check size={16} strokeWidth={2.25} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="flex flex-col items-center gap-2">
              <button type="submit" className="btn-primary w-full">
                Publish
              </button>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center justify-center min-h-[44px] px-2 text-[14px] font-medium text-[#0B6B4F] hover:text-[#08523D] underline underline-offset-4 cursor-pointer"
              >
                Back
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
