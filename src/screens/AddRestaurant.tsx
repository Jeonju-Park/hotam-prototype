import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Screen from '../components/Screen'
import AppBar from '../components/AppBar'
import Button from '../components/Button'
import { Photo } from '../components/Placeholder'

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  placeholder: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-caption font-semibold text-ink">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-12 rounded-md bg-surface-soft px-3.5 text-base text-ink shadow-[inset_0_0_0_1px_#ECE8E1] outline-none placeholder:text-faint focus:shadow-[0_0_0_1.5px_#1C1916]"
      />
    </div>
  )
}

// 식당 추가 — 폼 목업.
export default function AddRestaurant() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [area, setArea] = useState('')
  const [category, setCategory] = useState('')
  const canSubmit = name.trim().length > 0

  return (
    <Screen appBar={<AppBar title="식당 추가" onBack={() => navigate(-1)} />}>
      <div className="flex flex-1 flex-col px-5 pt-2 anim-fade">
        <Photo className="mb-4 h-[140px] w-full" rounded="md" iconSize={30} label="대표 사진 추가" />
        <div className="flex flex-col gap-3.5">
          <Field label="가게 이름" value={name} onChange={setName} placeholder="예) 을지로 골뱅이" />
          <Field label="동네" value={area} onChange={setArea} placeholder="예) 중구" />
          <Field label="카테고리" value={category} onChange={setCategory} placeholder="예) 노포·안주" />
        </div>
        <div className="mt-auto pb-5 pt-6">
          <Button variant="cta" size="lg" glow fullWidth disabled={!canSubmit} onClick={() => navigate(-1)}>
            추가 요청하기
          </Button>
          <div className="mt-2 text-center text-tiny text-faint">
            제출하면 탐이가 확인 후 등록해요
          </div>
        </div>
      </div>
    </Screen>
  )
}
