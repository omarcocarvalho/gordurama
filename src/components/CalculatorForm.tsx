import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Gender, BodyFatInput } from '../lib/bodyFat'

interface CalculatorFormProps {
  onCalculate: (input: BodyFatInput) => void
  onReset: () => void
}

export function CalculatorForm({ onCalculate, onReset }: CalculatorFormProps) {
  const { t } = useTranslation()
  const [gender, setGender] = useState<Gender>('male')
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [age, setAge] = useState('')
  const [waist, setWaist] = useState('')
  const [neck, setNeck] = useState('')
  const [hip, setHip] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onCalculate({
      height: parseFloat(height),
      weight: parseFloat(weight),
      age: parseInt(age, 10),
      gender,
      waist: parseFloat(waist),
      neck: parseFloat(neck),
      hip: gender === 'female' ? parseFloat(hip) : undefined,
    })
  }

  const handleReset = () => {
    setHeight('')
    setWeight('')
    setAge('')
    setGender('male')
    setWaist('')
    setNeck('')
    setHip('')
    onReset()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Gender selector */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {t('form.gender')}
        </label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="gender"
              value="male"
              checked={gender === 'male'}
              onChange={() => setGender('male')}
              className="text-blue-600"
            />
            {t('form.male')}
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="gender"
              value="female"
              checked={gender === 'female'}
              onChange={() => setGender('female')}
              className="text-blue-600"
            />
            {t('form.female')}
          </label>
        </div>
      </div>

      {/* Numeric inputs */}
      {[
        { key: 'height', value: height, setter: setHeight },
        { key: 'weight', value: weight, setter: setWeight },
        { key: 'age', value: age, setter: setAge },
        { key: 'waist', value: waist, setter: setWaist },
        { key: 'neck', value: neck, setter: setNeck },
      ].map(({ key, value, setter }) => (
        <div key={key}>
          <label
            htmlFor={key}
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            {t(`form.${key}`)}
          </label>
          <input
            id={key}
            type="number"
            step="0.1"
            required
            value={value}
            onChange={(e) => setter(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>
      ))}

      {/* Hip input — only for female */}
      {gender === 'female' && (
        <div>
          <label
            htmlFor="hip"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            {t('form.hip')}
          </label>
          <input
            id="hip"
            type="number"
            step="0.1"
            required
            value={hip}
            onChange={(e) => setHip(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 rounded-md bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700 transition-colors"
        >
          {t('form.calculate')}
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="flex-1 rounded-md border border-gray-300 px-4 py-2 font-medium hover:bg-gray-50 transition-colors"
        >
          {t('form.reset')}
        </button>
      </div>
    </form>
  )
}
