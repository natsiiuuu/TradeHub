import { Link } from 'react-router-dom';
import { formatRupiah } from '../utils/barangHelper';
import GambarBarang from './GambarBarang';

export default function KartuBarang(props) {
  const data = props.barang || props.item || props.data || props;

  if (!data || !data.nama) {
    return null;
  }

  const badgeStatus =
    data.status === 'Tersedia'
      ? 'bg-success'
      : data.status === 'Dipesan'
        ? 'bg-warning text-dark'
        : 'bg-secondary';

  return (
    <div className="card h-100 shadow-sm border-0">
      <GambarBarang
        src={data.gambar}
        alt={data.nama}
        width="400"
        height="200"
        loading="lazy"
        decoding="async"
        className="card-img-top w-100"
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="badge bg-primary-subtle text-primary">{data.kategori}</span>
          <span className={`badge ${badgeStatus}`}>{data.status || 'Tersedia'}</span>
        </div>
        <h5 className="card-title fw-bold">{data.nama}</h5>
        <p className="text-success fw-bold fs-5 mb-2">{formatRupiah(data.harga)}</p>
        <p className="text-muted small mb-3">
          <i className="bi bi-geo-alt me-1"></i>
          {data.lokasi} &bull; {data.kondisi}
        </p>
        <Link to={`/barang/${data.id}`} className="btn btn-outline-primary btn-sm mt-auto">
          Lihat Detail
        </Link>
      </div>
    </div>
  );
}